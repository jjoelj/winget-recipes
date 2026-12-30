import { glob, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';

import { $ } from 'bun';
import Papa from 'papaparse';

const CSV = 'maintainers.csv';
// The last version of the list in which winget-pkgs moderators recorded who submits a package. winget-pkgs no longer has the file.
const VALIDATION = 'microsoft/winget-pkgs/blob/9267018a3a16f9bee7c95e0c364d5331cbc473ba/Tools/ManualValidation/ManualValidationPipeline.csv';

async function checkout(repo: string, paths: string[]) {
	const dir = await mkdtemp(join(tmpdir(), 'maintainers-'));
	await $`git clone --quiet --depth 1 --filter=blob:none --sparse https://github.com/${repo}.git ${dir}`;
	await $`git -C ${dir} sparse-checkout set --no-cone ${paths}`.quiet();
	return dir;
}

const files = (cwd: string, pattern: string) => Array.fromAsync(glob(pattern, { cwd }));

async function dumplings() {
	const dir = await checkout('SpecterShell/Dumplings', [
		'/Tasks/*/Config.yaml',
		'/Tasks/*/Script.ps1',
	]);
	const ids: string[] = [];
	for (const path of await files(dir, 'Tasks/*/Config.yaml')) {
		const config = Bun.YAML.parse(await readFile(join(dir, path), 'utf8')) as Record<string, any>;
		const script = await readFile(join(dir, dirname(path), 'Script.ps1'), 'utf8').catch(() => '');
		if (
			config.Skip ||
			config.CheckVersionOnly ||
			!/\b(Complete-DumplingsTaskUpdate|Submit-DumplingsTaskManifest)\b/.test(script)
		)
			continue;
		ids.push(
			...[
				config.WinGetIdentifier,
				config.WinGetIdentifierModule,
				...Object.values(config.WinGetIdentifierModules ?? {}),
			].filter(Boolean),
		);
		// Mozilla tasks also submit <Id>.<locale> for each entry of $Locales ('multi' is <Id>.MSIX).
		const locales = /^\$Locales = @\(([^)]*)\)/m.exec(script)?.[1];
		if (locales && script.includes('"${WinGetIdentifierPrefix}.${Locale}"'))
			for (const [, locale] of locales.matchAll(/'([^']+)'/g))
				if (locale !== 'en-US') ids.push(`${config.WinGetIdentifier}.${locale === 'multi' ? 'MSIX' : locale}`);
	}
	// This fixed entry would hide an empty list from the check below.
	if (!ids.length) throw new Error('Found no submitting tasks in SpecterShell/Dumplings');
	ids.push('BtbN.FFmpeg.*');
	return ids;
}

// Reads both the flat layout (shards/*.ts) and the older json and script folders.
async function shards(dir: string) {
	const ids: string[] = [];
	for (const path of await files(dir, 'shards/{*.ts,json/*.json,script/*.ts}')) {
		if (!path.endsWith('.Group.ts')) {
			ids.push(basename(path).replace(/\.(json|ts)$/, ''));
			continue;
		}
		// A group file exports one shard for each Id.
		const group = (await readFile(join(dir, path), 'utf8')).split(/^export default \{$/m)[1] ?? '';
		const members = [...group.matchAll(/^\t'([^']+)':/gm)].map(([, id]) => id!);
		if (!members.length) throw new Error(`Found no package Ids in ${path}`);
		ids.push(...members);
	}
	return ids;
}

async function anthelion() {
	return shards(await checkout('UnownPlain/anthelion', ['/shards/']));
}

async function b0t() {
	const lists = ['github-releases-monitored.yml', 'script-packages.yml'];
	const dir = await checkout(
		'b0t-at/winget-pkgs-updates',
		lists.map((list) => `/${list}`),
	);
	const packages = await Promise.all(
		lists.map(
			async (list) =>
				Bun.YAML.parse(await readFile(join(dir, list), 'utf8')) as { id: string }[],
		),
	);
	return packages.flat().map(({ id }) => id);
}

// KarbitsCode also sends pull requests by hand. Only a package that a workflow run has updated is maintained.
async function karbits() {
	const dir = await checkout('KarbitsCode/winget-pkgs2', ['/update/auto/auto_*.py']);
	const folders: string[] = [];
	for (const path of await files(dir, 'update/auto/auto_*.py'))
		for (const [, folder] of (await readFile(join(dir, path), 'utf8')).matchAll(/Path\("(manifests[^"]+)"\)/g))
			folders.push(`/${folder!.replaceAll('\\\\', '/')}/`);
	await $`git -C ${dir} sparse-checkout add ${folders}`.quiet();
	const ids = new Set<string>();
	for (const path of await files(dir, 'manifests/**/*.installer.yaml'))
		ids.add(path.split('/').slice(2, -2).join('.'));
	const query = 'repo:microsoft/winget-pkgs is:pr is:merged author:KarbitsCode "Automatic submission from run" in:body';
	const titles = await $`gh api --paginate -X GET search/issues -f q=${query} -f sort=created -f per_page=100 --jq '.items[].title'`.text();
	const updated = new Set([...titles.matchAll(/^(?:(?:New|Update|Add) version: )?(\S+) version /gm)].map(([, id]) => id));
	return [...ids].filter((id) => updated.has(id));
}

// A winget-pkgs .package file reserves its folder for its owners, so `<folder Id>.*` covers the folder Id too.
async function owners() {
	const dir = await checkout('microsoft/winget-pkgs', ['/manifests/**/.package']);
	const ids: Record<string, string[]> = {};
	for (const path of await files(dir, 'manifests/**/.package')) {
		const id = dirname(path).split('/').slice(2).join('.');
		for (const { login } of JSON.parse(await readFile(join(dir, path), 'utf8')).owners)
			(ids[login] ??= []).push(`${id}.*`);
	}
	return ids;
}

// 'must' rows reserve a package for the listed logins, even when they send updates by hand. 'auto' rows are updated automatically.
async function validation() {
	const response = await fetch(`https://raw.githubusercontent.com/${VALIDATION.replace('/blob/', '/')}`);
	if (!response.ok) throw new Error(`${response.url} answered ${response.status}`);
	return Papa.parse<string[]>(await response.text())
		.data.map(([id = '', logins = '', strictness, updateType], index) => ({
			id: id.trim(),
			// '(Microsoft)' is any Microsoft account.
			logins: logins.replace(/[()]/g, '').split('/').filter(Boolean),
			reserved: strictness === 'must' || updateType === 'auto',
			evidence: `https://github.com/${VALIDATION}#L${index + 1}`,
		}))
		.filter(({ logins, reserved }) => logins.length && reserved);
}

const bots = {
	...Object.fromEntries(Object.entries(await owners()).map(([login, ids]) => [login, async () => ids])),
	spectopo: dumplings,
	UnownBot: anthelion,
	'damn-good-b0t': b0t,
	KarbitsCode: karbits,
	[process.env.GITHUB_REPOSITORY_OWNER ?? 'pl4nty']: () => shards('.'),
};

const rows = new Map<string, { id: string; maintainers: Set<string>; evidence?: string }>();
const row = (id: string) => {
	const key = id.toLowerCase();
	if (!rows.has(key)) rows.set(key, { id, maintainers: new Set() });
	return rows.get(key)!;
};

await Promise.all(
	Object.entries(bots).map(async ([bot, list]) => {
		const ids = await list();
		// An empty list means the source moved, not that the bot dropped every package.
		if (!ids.length) throw new Error(`Found no packages for ${bot}`);
		for (const id of ids) row(id).maintainers.add(bot);
	}),
);

// Every other login is added by hand, with evidence.
const previous = await readFile(CSV, 'utf8').catch(() => '');
for (const [id, maintainers = '', evidence] of Papa.parse<string[]>(previous, { skipEmptyLines: true }).data.slice(1)) {
	const logins = maintainers.split(';').filter((login) => login && !(login in bots));
	if (!id || !evidence || !logins.length || evidence.includes(VALIDATION)) continue;
	for (const login of logins) row(id).maintainers.add(login);
	row(id).evidence = evidence;
}
for (const { id, logins, evidence } of await validation()) {
	if (row(id).evidence) continue;
	for (const login of logins) row(id).maintainers.add(login);
	row(id).evidence = evidence;
}

const lines = [...rows.values()]
	.sort((a, b) => a.id.toLowerCase().localeCompare(b.id.toLowerCase()))
	.map((r) => [r.id, [...r.maintainers].sort().join(';'), r.evidence ?? '']);
await writeFile(CSV, Papa.unparse([['PackageIdentifier', 'Maintainers', 'Evidence'], ...lines], { newline: '\n' }) + '\n');

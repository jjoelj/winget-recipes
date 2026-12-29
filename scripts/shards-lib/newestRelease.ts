interface Options {
	owner: string;
	repo: string;
	/** Tag of the releases to use. */
	tag?: RegExp;
	/** Names of the installers. */
	asset: RegExp;
	/** Reads the version (group 1) from the tag or from the first installer name. */
	version: { tag: RegExp } | { asset: RegExp };
}

/**
 * Finds the highest version in a repo's 100 newest releases that has the installers. For repos where
 * `latest` is another product or has no installer, or where only the file name gives the version.
 */
export const newestRelease = async ({ owner, repo, tag, asset, version }: Options) => {
	const { data: releases } = await Anthelion.github.rest.repos.listReleases({
		owner,
		repo,
		per_page: 100,
	});
	const [newest] = releases
		.filter(({ draft, tag_name }) => !draft && (!tag || tag.test(tag_name)))
		.flatMap(({ tag_name, assets }) => {
			const installers = assets.filter(({ name }) => asset.test(name));
			if (!installers[0]) return [];
			const found =
				'tag' in version ? version.tag.exec(tag_name) : version.asset.exec(installers[0].name);
			if (!found?.[1]) return [];

			return [{ version: found[1], data: { urls: installers.map((a) => a.browser_download_url) } }];
		})
		.sort((a, b) => Anthelion.compareVersions(b.version, a.version));
	if (!newest) throw new Error(`No release of ${owner}/${repo} has a matching installer`);

	return newest;
};

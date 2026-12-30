import { filenameVersion } from './filenameVersion';

export function hanFlow({
	name,
	publisher = 'QUANTUM MATERIALS Corp.',
	productCode,
	file = `HanFlow%20${name}%20Setup%20{version}.exe`,
}: {
	name: string;
	publisher?: string;
	productCode: string;
	file?: string;
}) {
	const folder = `https://hanflowpc.com/dl/${name.toLowerCase()}/`;

	return defineShard({
		strategy: () => filenameVersion(folder, /Setup[ -](\d+(?:\.\d+)+)\.exe/),
		// Komac cannot read the DisplayVersion of these installers
		urls: ({ packageVersion }) => [
			{
				url: folder + file.replace('{version}', packageVersion),
				overrides: {
					AppsAndFeaturesEntries: [
						{
							DisplayName: `HanFlow ${name}`,
							Publisher: publisher,
							DisplayVersion: packageVersion,
							ProductCode: productCode,
						},
					],
				},
			},
		],
	});
}

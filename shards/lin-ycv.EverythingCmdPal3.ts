import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'lin-ycv',
			repo: 'EverythingCommandPalette',
			asset: /^VictorLin\.EverythingCP3_.*_x64__.*\.msix$/i,
			version: { asset: /_(\d+(?:\.\d+)+)_x64/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/lin-ycv/EverythingCommandPalette/releases/tag/v0.12.26083.0',
	},
});

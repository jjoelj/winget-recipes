import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Rohit978',
			repo: 'potato-browser',
			asset: /^POTATO\.Browser\.Setup\..*\.exe$/i,
			version: { asset: /Setup\.(\d+(?:\.\d+)+)\.exe$/i },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Rohit978/potato-browser/releases/tag/v2.0.1',
	},
});

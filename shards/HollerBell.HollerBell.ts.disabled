import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'hollerbell',
			repo: 'holler-bell',
			asset: /setup\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/hollerbell/holler-bell/releases/tag/v{version}',
	},
});

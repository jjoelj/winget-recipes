import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'spacemeshos',
			repo: 'smapp',
			asset: /setup.*\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: { releaseNotesUrl: 'https://github.com/spacemeshos/smapp/releases/tag/v0.2.6' },
});

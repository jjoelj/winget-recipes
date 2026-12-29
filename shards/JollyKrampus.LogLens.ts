import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'JollyKrampus',
			repo: 'loglens',
			asset: /^LogLens\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/JollyKrampus/loglens/releases/tag/v{version}',
	},
});

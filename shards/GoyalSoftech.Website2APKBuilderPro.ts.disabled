import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'praveshagrawal',
			repo: 'Website-2-APK-Builder',
			asset: /\.exe$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: {
		releaseNotesUrl:
			'https://github.com/praveshagrawal/Website-2-APK-Builder/releases/tag/v{version}',
	},
});

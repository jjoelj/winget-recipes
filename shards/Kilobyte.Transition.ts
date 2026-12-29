import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'jgm240',
			repo: 'kilobyte',
			asset: /^kilobyte-transition-[\d.]+-windows-x64\.zip$/,
			version: { asset: /(\d+(?:\.\d+)+)-windows/ },
		}),
	urls: ({ data: { urls } }) => urls,
	releaseNotes: { releaseNotesUrl: 'https://github.com/jgm240/kilobyte/releases/tag/windows-v1.5' },
});

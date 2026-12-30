import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'deepcarryai',
			repo: 'carrycode',
			asset: /windows.*\.zip$/i,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});

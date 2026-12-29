export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.computec.one/software/appengine/releases.json',
		regex: /version":\s*"(\d+\.\d+\.\d+-rc-\d+)/i,
	},
	urls: [
		'https://download.computec.one/software/appengine/releases/CompuTec.AppEngine.{version}.msi',
	],
});

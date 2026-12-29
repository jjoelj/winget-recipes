export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vovsoft.com/version-history/disk-benchmark/',
		regex: /<span class="notranslate">Disk Benchmark (?<version>\d+\.\d+)<\/span>/i,
	},
	version: '{version}.0.0',
	urls: [
		'https://files.vovsoft.com/disk-benchmark.exe',
		'https://files.vovsoft.com/disk-benchmark-portable.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://vovsoft.com/version-history/disk-benchmark/',
	},
});

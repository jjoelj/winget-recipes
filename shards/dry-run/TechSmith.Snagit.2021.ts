export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/43410747342605-Snagit-Windows-2021-Version-History',
		regex: /20(21\.\d+\.\d+)/i,
	},
	urls: ['https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe'],
});

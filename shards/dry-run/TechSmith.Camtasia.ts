export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.techsmith.com/camtasiastudio/releases/camtasia.exe'],
});

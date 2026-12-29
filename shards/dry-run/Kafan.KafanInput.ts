export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://input-download.kfsafe.cn/Kafan_Input.exe'],
});

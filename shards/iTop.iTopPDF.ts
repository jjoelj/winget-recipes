export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.itopupdate.com/dl/itop_pdf_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.itopupdate.com/dl/itop_pdf_setup.exe',
		header: 'etag',
	},
	replace: true,
});

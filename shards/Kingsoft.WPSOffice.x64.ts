export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://plus.wps.cn/ops/opsd/api/v1/policy?window_key=wps365_download_pc_muti',
		regex:
			/(?<url>https:\/\/[^"\\]+\/WPS365_office_(?<version>\d+(?:\.\d+)+)_xiezuo_[\d.]+_x64_[\d.]+\.exe)/i,
	},
	urls: ['{captures.url}'],
});

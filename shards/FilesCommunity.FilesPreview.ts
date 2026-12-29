export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.community/download/__data.json',
		regex: /"\d[\d.]+","(\d+\.\d+\.\d+)\.\d+"/i,
	},
	urls: [
		'https://cdn.files.community/files/preview/Files.Package_{version}.0_Test/Files.Package_{version}.0_x64_arm64.msixbundle',
	],
});

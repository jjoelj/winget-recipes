export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.files.community/files/preview/Files.Package.appinstaller',
		regex: /Files\.Package_(\d+\.\d+\.\d+)\.0_x64_arm64\.msixbundle/,
	},
	urls: [
		'https://cdn.files.community/files/preview/Files.Package_{version}.0_Test/Files.Package_{version}.0_x64_arm64.msixbundle',
	],
});

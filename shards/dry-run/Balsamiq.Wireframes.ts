export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://build_archives.s3.amazonaws.com/',
		regex: /Balsamiq_Wireframes_(\d+(?:\.\d+)+)_x64_Setup\.exe/i,
	},
	urls: [
		'https://build_archives.s3.amazonaws.com/Wireframes-Windows/Balsamiq_Wireframes_{version}_x86_Setup.exe',
		'https://build_archives.s3.amazonaws.com/Wireframes-Windows/Balsamiq_Wireframes_{version}_x64_Setup.exe',
	],
});

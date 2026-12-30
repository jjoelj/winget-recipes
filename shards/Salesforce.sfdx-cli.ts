export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://developer.salesforce.com/media/salesforce-cli/sfdx/channels/stable/sfdx-win32-x64-buildmanifest',
		path: 'version',
	},
	urls: ['https://developer.salesforce.com/media/salesforce-cli/sfdx/channels/stable/sfdx-x64.exe'],
	replace: true,
});

export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microsoft.com/en-us/download/details.aspx?id=46703',
		regex:
			/(?<url>https:\/\/download\.microsoft\.com\/download\/[\da-f/-]+\/Surface_Diagnostic_Toolkit_for_Business_v(?<version>\d+(?:\.\d+)+))\.msi/i,
	},
	version: { source: 'display' },
	urls: ['{captures.url}.msi', '{captures.url}_x86.msi'],
	state: { source: 'value', value: '{version}' },
});

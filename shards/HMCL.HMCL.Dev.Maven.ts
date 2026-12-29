export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/maven-metadata.xml',
		path: 'metadata.versioning.release',
	},
	urls: ['https://repo1.maven.org/maven2/org/glavo/hmcl/hmcl-dev/{version}/hmcl-dev-{version}.exe'],
});

export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://storage.openvinotoolkit.org/filetree.json',
		regex: /openvino_model_server_(2026\.3\.0\.\d+)\.msix/i,
	},
	urls: [
		'https://storage.openvinotoolkit.org/repositories/openvino_model_server/winget/{version}/openvino_model_server_{version}.msix',
	],
});

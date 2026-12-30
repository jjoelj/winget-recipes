export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://kn-cdn.codemao.cn/application/kitten_update_info.json',
		path: 'version',
	},
	urls: ['https://kn-cdn.codemao.cn/zh/kitten-editor/win_kitten_installer_{version}.exe'],
});

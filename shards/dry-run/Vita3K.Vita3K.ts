export default defineShard({
	strategy: async () => {
		const { data: release } = await Anthelion.github.rest.repos.getReleaseByTag({
			owner: 'Vita3K',
			repo: 'Vita3K',
			tag: 'continuous',
		});
		const [, commit] = Anthelion.match(
			release.body ?? '',
			/commit: ([\da-f]{40})/,
			'No commit in the release text',
		);
		const [, build] = Anthelion.match(
			release.body ?? '',
			/Vita3K Build: (\d+)/,
			'No build number in the release text',
		);
		const cmake = await Anthelion.ky(
			`https://raw.githubusercontent.com/Vita3K/Vita3K/${commit}/cmake/version.cmake`,
		).text();
		const parts = ['HI', 'MID', 'LO'].map(
			(part) =>
				Anthelion.match(
					cmake,
					new RegExp(String.raw`APP_VER_${part} (\d+)`),
					'No version in version.cmake',
				)[1],
		);

		return { version: [...parts, build].join('.') };
	},
	urls: ['https://github.com/Vita3K/Vita3K/releases/download/continuous/windows-latest.zip'],
});

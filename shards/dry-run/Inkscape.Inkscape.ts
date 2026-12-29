export default defineShard({
	strategy: async () => {
		const read = (path: string) => Anthelion.ky(`https://inkscape.org${path}`).text();
		const {
			groups: [version],
		} = Anthelion.match(
			await read('/release/'),
			/\/release\/inkscape-(\d+(?:\.\d+)+)\//,
			'No Inkscape release found',
		);
		const files = await Promise.all(
			['64-bit/msi', '64-bit/exe'].map(async (path) => {
				const { groups } = Anthelion.match(
					await read(`/release/inkscape-${version}/windows/${path}/dl/`),
					/url=\/gallery\/item\/\d+\/([^"]+)"/,
					`No download for ${path}`,
				);
				return `https://media.inkscape.org/dl/resources/file/${groups[0]}`;
			}),
		);

		return { version, data: { files } };
	},
	urls: ({ data: { files } }) => files,
});

export default defineShard({
	strategy: async () => {
		const { IIC: releases } = await Anthelion.ky(
			'https://data.services.jetbrains.com/products/releases?code=IIC&type=eap',
		).json<{ IIC: { build: string; downloads: Record<string, { link: string } | undefined> }[] }>();
		// The feed also lists the unified IntelliJ IDEA since 2025.3.
		const { build, downloads } = releases.find(({ downloads }) =>
			downloads.windows?.link.includes('/ideaIC-'),
		)!;
		return {
			version: build,
			data: { links: [downloads.windows!.link, downloads.windowsARM64!.link] },
		};
	},
	urls: ({ data: { links } }) => links,
});

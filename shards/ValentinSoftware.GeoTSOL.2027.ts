export default defineShard({
	strategy: 'redirect-match',
	version: 'GeoTSOL {version}',
	redirectMatch: {
		url: ['https://valentin-software.com/downloads/geotsol/latest'],
		regex: /setup_geotsol_(2027)_\d+\.exe/i,
	},
});

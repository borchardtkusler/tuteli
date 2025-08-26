module.exports = {
	printWidth: 100,
	tabWidth: 8,
	useTabs: true,
	singleQuote: true,
	bracketSameLine: true,
	trailingComma: 'es5',

	plugins: [require.resolve('prettier-plugin-tailwindcss')],
	tailwindAttributes: ['className'],
};

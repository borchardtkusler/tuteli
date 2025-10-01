/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./App.{js,ts,tsx}',
		'./components/**/*.{js,ts,tsx}',
		'./screens/**/*.{js,ts,tsx}',
		'./navigation/**/*.{js,ts,tsx}',
	],

	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				blue: {
					100: '#B7D7F0',
					200: '#3891A6',
					300: '#20325D',
					400: '#2F3640',
				},
				brown: {
					100: '#A08794',
					200: '#391407',
				},
				warm: {
					100: '#DE493B',
					200: '#B9314F',
				},
				neutrals: {
					100: '#FFFFFF',
					200: '#FAEDE2',
					300: '#767676',
					400: '#180F1D',
				},
				support: {
					default: {
						100: '#BBE3FF',
					},
					success: {
						100: '#D0F7DD',
					},
					error: {
						100: '#F7D0D0',
					},
				},
			},
			fontSize: {
				'title-xl': ['32px', { lineHeight: '40px' }],
				'title-lg': ['28px', { lineHeight: '36px' }],
				'title-md': ['24px', { lineHeight: '32px' }],
				'title-sm': ['20px', { lineHeight: '28px' }],

				'subtitle-lg': ['20px', { lineHeight: '28px' }],
				'subtitle-md': ['18px', { lineHeight: '26px' }],
				'subtitle-sm': ['16px', { lineHeight: '24px' }],

				'body-lg': ['18px', { lineHeight: '26px' }],
				'body-md': ['16px', { lineHeight: '24px' }],
				'body-sm': ['14px', { lineHeight: '22px' }],
				'body-xs': ['12px', { lineHeight: '18px' }],
			},
		},
	},
	plugins: [],
};

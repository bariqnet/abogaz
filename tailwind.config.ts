import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic':
					'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
			},
		},
	},
	plugins: [require("@tailwindcss/typography"), require("daisyui")],
	daisyui: {
		themes: [
			{
				shopify: {
					"primary": "#008060",      // Shopify green
					"secondary": "#f4f6f8",    // Light gray background
					"accent": "#5c6ac4",       // Shopify blue
					"neutral": "#212b36",      // Dark text
					"base-100": "#ffffff",     // White background
					"base-200": "#f9fafb",     // Slightly off-white
					"base-300": "#f4f6f8",     // Light gray
					"info": "#2c6ecb",         // Info blue
					"success": "#36b37e",      // Success green
					"warning": "#ffab00",      // Warning yellow
					"error": "#d72c0d",        // Error red
				},
			},
		],
	},
}
export default config

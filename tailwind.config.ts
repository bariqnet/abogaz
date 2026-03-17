import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			colors: {
				primary: "#008060",
				secondary: "#f4f6f8",
				accent: "#5c6ac4",
				neutral: "#212b36",
				info: "#2c6ecb",
				success: "#36b37e",
				warning: "#ffab00",
				error: "#d72c0d",
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic':
					'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
			},
		},
	},
	plugins: [require("@tailwindcss/typography")],
}
export default config

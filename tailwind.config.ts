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
				light: {
					"primary": "#2b404d",
					"secondary": "#bbf5ba",
					"accent": "#ff301c",
					"neutral": "#0f1023",
					"base-100": "#fff",
					"base-200": "#f6f7fb",
					"base-300": "#fafbfc",
					"info": "#98d7f0",
					"success": "#9cdcc5",
					"warning": "#e0ca96",
					"error": "#FF0000",
				},
			},
			// {
			// 	dark: {
			// 		"primary": "#2b49ff",
			// 		"secondary": "#00b5b4",
			// 		"accent": "#ff301c",
			// 		"neutral": "#4e5168",
			// 		"base-100": "#393b51",
			// 		"base-200": "#2b2d43",
			// 		"base-300": "#0f1023",
			// 		"info": "#98d7f0",
			// 		"success": "#9cdcc5",
			// 		"warning": "#e0ca96",
			// 		"error": "#f8bbb0",
			// 	},
			// },
		],
	},
}
export default config

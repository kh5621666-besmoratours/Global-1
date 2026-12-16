/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        besmora: {
          beige: "#FAF6F0",
          beigeDark: "#EFE6D5",
          pepsi: "#005CB9",
          pepsiLight: "#0073E6",
          gold: "#D4AF37",
          goldLight: "#F3E5AB",
        },
      },
    },
  },
  plugins: [],
};

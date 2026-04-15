/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        zoo: {
          primary: "#104c2c",
          "primary-light": "#59e091",
          "primary-dark": "#1e5937",
          secondary: "#091a25",
          sand: "#ebdab6",
          paper: "#167848",
        },
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"],
      },
      boxShadow: {
        paper:
          "0px 3px 3px -2px rgba(0,0,0,0.2), 0px 3px 4px 0px rgba(0,0,0,0.14), 0px 1px 8px 0px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

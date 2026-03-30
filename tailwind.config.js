/** @type {import('tailwindcss').Config} */
module.exports = {
  // Note: update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#f9c4dc",
        white: {
          DEFAULT: "#ffffff",
          100: "#434141",
          200: "#eed3e8",
        },
        gray: {
          100: "#f0ebeb",
          200: "#f0ebeb",
        },
        dark: {
          100: "#05060a",
        },
        error: "#fb9696",
        success: "#b8e1cd",
      },
      fontFamily: {
        quicksand: ["Quicksand-Regular", "sans-serif"],
        "quicksand-bold": ["Quicksand-Bold", "sans-serif"],
        "quicksand-semibold": ["Quicksand-SemiBold", "sans-serif"],
        "quicksand-light": ["Quicksand-Light", "sans-serif"],
        "quicksand-meduim": ["Quicksand-Medium", "sands-serif"],
      },
    },
  },
  plugins: [],
};

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)",
      },
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d7ebff",
          500: "#3b82f6",
          700: "#1d4ed8",
        },
      },
      animation: {
        pulsefast: "pulse 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

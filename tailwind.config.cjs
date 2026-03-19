/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Satoshi", "ui-sans-serif", "system-ui"],
        display: ["Clash Display", "Satoshi", "ui-sans-serif"]
      },
      colors: {
        ink: "#07111f",
        canvas: "#040814",
        neon: "#62f6ff",
        electric: "#7c4dff",
        blush: "#ff4fd8"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 80px rgba(98,246,255,0.18)",
        float: "0 24px 70px rgba(3,8,20,0.45)"
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(124,77,255,0.45), transparent 28%), radial-gradient(circle at top right, rgba(98,246,255,0.2), transparent 22%), linear-gradient(135deg, #020617 0%, #081224 52%, #040814 100%)"
      }
    }
  },
  plugins: []
};


import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        apv: {
          blue: "#002F6C",
          red: "#D71920",
          ink: "#071526",
          mist: "#F4F7FB",
        },
      },
      boxShadow: {
        card: "0 18px 50px rgba(0, 47, 108, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;

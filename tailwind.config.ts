import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ibzs: {
          navy: "#0A2540",
          blue: "#1E3A8A",
          accent: "#2563EB",
          lightBlue: "#EFF6FF",
          whatsapp: "#10B981",
          whatsappHover: "#059669",
          amber: "#D97706",
          cardBg: "#FFFFFF",
          bg: "#F8FAFC",
        },
      },
    },
  },
  plugins: [],
};
export default config;

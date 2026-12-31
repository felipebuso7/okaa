import type { Config } from "tailwindcss";
export default {
  content:["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme:{extend:{colors:{olive:"#45483b",sand:"#d1a27e",cream:"#f2ede4",ink:"#252a23",bronze:"#9f583d"},fontFamily:{sans:["var(--font-sans)","Arial","sans-serif"],serif:["var(--font-editorial)","Georgia","serif"]}}},
  plugins:[],
} satisfies Config;

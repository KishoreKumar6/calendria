import localFont from "next/font/local";

const clashDisplay = localFont({
  src: [
    {
      path: "./ClashDisplay-Variable.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: './ClashDisplay-Semibold.otf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: "--font-clash-display",
  display: "swap",
});

export default clashDisplay;

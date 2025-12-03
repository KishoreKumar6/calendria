import localFont from "next/font/local";

const satoshi = localFont({
  src: [
    {
      path: "./Satoshi-Regular.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export default satoshi;

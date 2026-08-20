import { Inter, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <div
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      style={{
        fontFamily: "var(--font-body)",
        "--font-heading": "var(--font-space-grotesk), 'Segoe UI', sans-serif",
        "--font-body": "var(--font-inter), 'Segoe UI', sans-serif",
      }}
    >
      <CustomCursor />
      <Component {...pageProps} />
    </div>
  );
}

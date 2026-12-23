
import "./globals.css";
import { Bebas_Neue, Montserrat } from "next/font/google";
import WaterEffects from "../components/watereffects";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Santosh Shrestha | Full-Stack Developer",
  description: "Full-Stack Developer and Aspiring Software Engineer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bebasNeue.variable} ${montserrat.variable}`}>
        <WaterEffects />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}

import {
  Poppins,
  Montserrat,
  Orbitron,
  Raleway,
  Roboto,
} from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-orbitron",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-raleway",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata = {
  title: "GyanDev | 3D Interactive Project Launcher",
  description:
    "3D Interactive Developer Portfolio & Project Order Launcher with multiple themes and live typography.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} ${orbitron.variable} ${raleway.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070709] text-white overflow-hidden">
        {children}
      </body>
    </html>
  );
}
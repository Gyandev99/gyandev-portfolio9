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
<<<<<<< HEAD
  title: "GyanDev (Gyan Dev) | Full-Stack, AI/ML & 3D Web Developer Portfolio",
  description:
    "Official 3D portfolio of GyanDev (Gyan Dev) — Full-Stack Developer, AI/ML Engineer, Android App Creator (StrictLock), and Three.js / React Three Fiber 3D WebGL Designer.",
    keywords: [
    "GyanDev",
    "Gyan Dev",
    "Gy Dev",
    "Gyan",
    "Dev",
    "Gyan developer",
    "Dev portfolio",
    "GyanDev 3D portfolio",
    "Full Stack Developer India",
    "AI ML Engineer",
    "Ai Automation Engineer",
    "Android App Developer StrictLock",
    "Three.js React Three Fiber Portfolio",
  ],
  authors: [{ name: "GyanDev", url: "https://gyandev-portfolio9.vercel.app" }],
  creator: "GyanDev",
  openGraph: {
    title: "GyanDev | gyandev-portfolio9 & Interactive Portfolio",
    description:
      "Explore interactive 3D projects, Android apps (StrictLock), AI/ML solutions, and Full-Stack development work by GyanDev.",
    url: "https://gyandev-portfolio9.vercel.app",
    siteName: "gyandev-portfolio9",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ 
  
  children }) 

   {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "GyanDev",
    alternateName: ["Gyan Dev", "Gyan", "Dev", "Gy Dev", "Gyandev99"],
    url: "https://gyandev-portfolio9.vercel.app",
    jobTitle: "Full-Stack Developer, AI/ML Engineer & 3D Web Developer",
    knowsAbout: [
      "Full-Stack Web Development",
      "Next.js",
      "React Three Fiber",
      "Three.js",
      "Artificial Intelligence & Machine Learning",
      "Android App Development",
      "Node.js",
      "MongoDB",
    ],
    sameAs: [
      "https://github.com/Gyandev99",
    ],
  };

=======
  title: "GyanDev | 3D Interactive Project Launcher",
  description:
    "3D Interactive Developer Portfolio & Project Order Launcher with multiple themes and live typography.",
};

export default function RootLayout({ children }) {
>>>>>>> 113b523f50286cfbae63be93988446811809ab44
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} ${orbitron.variable} ${raleway.variable} ${roboto.variable} h-full antialiased`}
    >
<<<<<<< HEAD
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
=======
>>>>>>> 113b523f50286cfbae63be93988446811809ab44
      <body className="min-h-full bg-[#070709] text-white overflow-hidden">
        {children}
      </body>
    </html>
  );
}
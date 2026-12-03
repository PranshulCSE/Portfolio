import "./globals.css";

const SITE_URL = "https://pranshulthreja.tech";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0f1c",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pranshul Threja | MERN Stack Developer Portfolio",
    template: "%s | Pranshul Threja",
  },
  description:
    "Portfolio of Pranshul Threja, an aspiring Software Development Engineer and MERN Stack Developer building scalable web applications with MongoDB, Express.js, React.js, and Node.js.",
  keywords: [
    "Pranshul Threja",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "MongoDB",
    "Express.js",
    "JavaScript",
    "Portfolio",
    "Software Engineer",
    "MCA Student",
  ],
  authors: [{ name: "Pranshul Threja", url: SITE_URL }],
  creator: "Pranshul Threja",
  publisher: "Pranshul Threja",
  applicationName: "Pranshul Threja Portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [{ url: "/images/Portrait2.png", type: "image/png" }],
    shortcut: ["/images/Portrait2.png"],
    apple: [{ url: "/images/Portrait2.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Pranshul Threja Portfolio",
    locale: "en_IN",
    title: "Pranshul Threja | MERN Stack Developer Portfolio",
    description:
      "Explore projects, experience, achievements, and contact details of Pranshul Threja, a MERN Stack Developer and MCA student focused on scalable software solutions.",
    url: `${SITE_URL}/`,
    images: [
      {
        url: "/images/Portrait2.png",
        alt: "Pranshul Threja - MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranshul Threja | MERN Stack Developer Portfolio",
    description:
      "Aspiring SDE and MERN Stack Developer. View my full-stack projects, technical achievements, and professional experience.",
    images: ["/images/Portrait2.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}

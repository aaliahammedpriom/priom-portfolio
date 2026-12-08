import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dev.priom.me"),
  title: "A Ali Ahammed Priom — Full-Stack Developer",
  description:
    "Backend-focused Full-Stack Developer (1.5+ years experience) and M.Sc. in Cyber Security candidate. Specialized in MERN, PERN, and Laravel, building scalable APIs, real-time systems, and Dockerized Linux deployments.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://dev.priom.me",
    title: "A Ali Ahammed Priom — Full-Stack Developer",
    description:
      "Backend-focused Full-Stack Developer (1.5+ years experience) and M.Sc. in Cyber Security candidate. Specialized in MERN, PERN, and Laravel, building scalable APIs, real-time systems, and Dockerized Linux deployments.",
    siteName: "A Ali Ahammed Priom",
    images: [{ url: "/profile.jpg", alt: "A Ali Ahammed Priom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "A Ali Ahammed Priom — Full-Stack Developer",
    description:
      "Backend-focused Full-Stack Developer (1.5+ years experience) and M.Sc. in Cyber Security candidate. Specialized in MERN, PERN, and Laravel.",
    images: ["/profile.jpg"],
  },
  icons: {
    icon: "/profile.jpg",
    apple: "/profile.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-bg text-text">{children}</body>
    </html>
  );
}

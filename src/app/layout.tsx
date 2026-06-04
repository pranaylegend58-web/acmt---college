import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ACMT - Atash College of Management & Technology, Pandhurna",
  description: "Atash College of Management & Technology (ACMT) Pandhurna - Affiliated to Dr. Harisingh Gour Vishwavidyalaya, Sagar (Central University) & Recognized by Government of Madhya Pradesh. Admissions Open 2026-27. Courses: BCA, BBA, B.Com, B.Sc, M.Sc, M.Com, PGDCA, MCM.",
  keywords: ["ACMT", "Atash College", "Pandhurna", "College", "BCA", "BBA", "B.Com", "M.Sc", "Admission 2026", "Madhya Pradesh College", "Sagar University"],
  authors: [{ name: "ACMT Pandhurna" }],
  icons: {
    icon: "/acmt-logo.png",
    apple: "/acmt-logo.png",
  },
  openGraph: {
    title: "ACMT - Atash College of Management & Technology, Pandhurna",
    description: "Admissions Open 2026-27 | BCA, BBA, B.Com, B.Sc, M.Sc & More | Affiliated to Dr. Harisingh Gour Vishwavidyalaya, Sagar",
    url: "https://www.atashcollege.com",
    siteName: "ACMT Pandhurna",
    images: [{ url: "/acmt-logo.png", width: 1024, height: 1024, alt: "ACMT Logo" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ACMT - Atash College of Management & Technology",
    description: "Admissions Open 2026-27 | Quality Higher Education in Pandhurna, MP",
    images: ["/acmt-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} antialiased bg-background text-foreground`} style={{ fontFamily: "'Poppins', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

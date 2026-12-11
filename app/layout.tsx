import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import StructuredData from "@/components/StructuredData";
import Spotlight from "@/components/Spotlight";
import Year from "@/components/Year";
import { me } from "@/lib/data";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--mono" });

const title = "Shriram Kumar | Full-Stack Laravel & React Developer, India";
const description =
  "Full-stack developer in Chandigarh, India with 4+ years in PHP Laravel, React.js and AWS. See 20+ live web and mobile projects, skills and resume.";
const cover = { url: "/og.jpg", width: 1200, height: 630, alt: "Shriram Kumar, full-stack developer for web and mobile products" };

export const metadata: Metadata = {
  metadataBase: new URL(me.site),
  title: { default: title, template: "%s | Shriram Kumar" },
  description,
  authors: [{ name: me.name, url: me.site }],
  creator: me.name,
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "profile", firstName: "Shriram", lastName: "Kumar", siteName: me.name, locale: "en_IN", url: "/", title, description, images: [cover] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.className} ${mono.variable}`}>
      {/* Browser extensions such as Grammarly add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip">Skip to content</a>
        <Backdrop />
        <Nav />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap">
            <p>© <Year built={new Date().getFullYear()} /> Shriram Kumar</p>
            <a href="#home">Back to top</a>
          </div>
        </footer>
        <StructuredData title={title} description={description} />
        <Spotlight />
      </body>
    </html>
  );
}

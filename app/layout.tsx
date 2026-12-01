import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource-variable/manrope";
import "lenis/dist/lenis.css";
import { Header } from "./header";
import { supportedPlantCount } from "./landing-content";
import "./globals.css";
import "./landing-experiences.css";
import "./readability.css";

export const viewport: Viewport = { themeColor: "#14251b" };

export const metadata: Metadata = {
  title: "GeoFlora | Identify Philippine Medicinal Plants",
  authors: [{ name: "Syncra" }],
  description: `Explore ${supportedPlantCount} Philippine medicinal plant species with leaf photo identification, reviewed profiles, and documented records in Luzon.`,
  openGraph: { title: "GeoFlora | Identify Philippine Medicinal Plants", type: "website" },
  icons: { icon: "/images/mark-colored.png" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    {children}
  </body></html>;
}

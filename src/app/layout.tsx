import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { COMPANY_INFO } from "@/data/biswanData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.website),
  title: {
    default:
      "BISWAN ENERGY™ — Retail Outlet (RO) Dealership & Corporate Portal | efficient as ever",
    template: "%s | BISWAN ENERGY™",
  },
  description:
    "BISWAN ENERGY™ (A Unit of Biswan Retail Energy Pvt. Ltd.) — India's integrated multi-fuel retail network for BS-VI Petrol, Diesel, CNG, EV Charging, and Highway Retail Outlet Dealerships.",
  keywords: [
    "Biswan Energy",
    "Biswan Energy Dealership",
    "Petrol Pump Dealership",
    "Retail Outlet Dealership India",
    "Fuel Station Investment",
    "CNG Dealership",
    "EV Charging Station",
    "Highway Retail Outlet",
    "Petrol Pump Investment",
    "Fuel Retail Business Opportunity",
    "Biswan Retail Energy Pvt Ltd",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_INFO.website,
    siteName: "BISWAN ENERGY™",
    title: "BISWAN ENERGY™ — Powering India's Energy Future",
    description:
      "Building a Smarter, Stronger and More Connected Energy Retail Network across India. 3,000+ Retail Outlets by 2031.",
    images: ["/assets/home/hero-station.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "BISWAN ENERGY™ — efficient as ever",
    description:
      "Retail Outlet (RO) Dealership & Corporate Portal — A Unit of Biswan Retail Energy Pvt. Ltd.",
    images: ["/assets/home/hero-station.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BISWAN ENERGY™",
    legalName: "Biswan Retail Energy Pvt. Ltd.",
    url: COMPANY_INFO.website,
    logo: `${COMPANY_INFO.website}/assets/logo/biswan-logo.jpg`,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-1/637, 3rd Floor, Near Mahindra Showroom, Janakpuri East",
      addressLocality: "New Delhi",
      postalCode: "110058",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B2545]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}

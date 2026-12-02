import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sayam Batra | Data Analyst & Business Intelligence",
  description: "Data Analyst & BCA student specialising in Python, SQL, Power BI and business intelligence. Experienced with Unacademy and JRD Nimbus Hyundai.",
  keywords: ["Data Analyst", "Business Analyst", "Power BI", "Python", "SQL", "Sayam Batra"],
  openGraph: {
    title: "Sayam Batra | Data Analyst",
    description: "Data Analyst specialising in Python, SQL, Power BI and business intelligence.",
    url: "https://sayambatra.in/portfolio",
    siteName: "Sayam Batra",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body style={{ background: "#050810", color: "#f1f5f9" }}>
        {children}
      </body>
    </html>
  );
}

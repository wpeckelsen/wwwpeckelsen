import Image from "next/image";
import "@fontsource-variable/roboto-mono";
import "./globals.css";
import { site } from "../lib/site.mjs";

export const metadata = { metadataBase: new URL(site.url), authors: [{ name: site.name }] };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="footer">
          <Image src="/smile.png" width={50} height={50} alt="" />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </footer>
      </body>
    </html>
  );
}

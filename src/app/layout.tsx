import type { Metadata } from "next";
import Head from "next/head";
import { Inter, Chakra_Petch } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

export const metadata: Metadata = {
  // metadataBase: new URL("https://dashboard.cellprotocol.science/"),
  title: "No Code. No Restrictions. Limitless Imagination.",
  description:
    "Nexora AI: Where your AI visions meet reality - zero code, zero boundaries, just infinite possibilities on a censorship-resistant blockchain.",
  openGraph: {
    title: "No Code. No Restrictions. Limitless Imagination.",
    description:
      "Nexora AI: Where your AI visions meet reality - zero code, zero boundaries, just infinite possibilities on a censorship-resistant blockchain.",
    // url: new URL("https://dashboard.cellprotocol.science/")
  },
};

const geist = localFont({
  src: "./fonts/geist.ttf",
  variable: "--geist",
});

const chakra_petch = Chakra_Petch({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--chakra_petch",
});

const inter = Inter({
  weight: ["400", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
  variable: "--inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <title>No Code. No Boundaries.Infinite Creativity.</title>
        <meta
          name="description"
          content="Turn your AI dreams into reality with Nexora - no coding, no limits, just unstoppable innovation on a censorship-resistant blockchain."
        />
        <meta property="og:image" content="./opengraph-image.jpg"></meta>
        {/* <meta property="og:url" content="https://dashboard.cellprotocol.science"></meta> */}
        <meta
          property="og:title"
          content="No Code. No Boundaries.Infinite Creativity."
        ></meta>
        {/* <meta property="og:site_name" content="https://dashboard.cellprotocol.science"></meta> */}
        <meta
          property="og:description"
          content="Turn your AI dreams into reality with Nexora - no coding, no limits, just unstoppable innovation on a censorship-resistant blockchain."
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.ico"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.ico"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.ico"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body
        className={`${chakra_petch.variable} ${inter.variable} ${geist.variable} font-geist`}
      >
        {children}
      </body>
    </html>
  );
}

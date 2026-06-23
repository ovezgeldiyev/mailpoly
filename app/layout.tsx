import MainLayout from "./layouts/main-layout";
import "./globals.css";
import "@/assets/css/main.scss";
export const viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
};

export const metadata = {
  title: {
    default: "Mailopoly",
    template: "Mailopoly",
  },
  description: "Monopolise your life. Your intelligent email assistant is here",
  keywords: ["Mailopoly", "Inbox", "Ai Inbox", "Inbox Assistant"],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    url: "https://mailpoly.vercel.app/",
    title: "Mailopoly",
    description:
      "Monopolise your life. Your intelligent email assistant is here",
    siteName: "Mailopoly",
    images: [
      {
        url: "https://mailpoly.vercel.app/preview.png",
        width: 1200,
        height: 630,
        alt: "preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mailopoly",
    description:
      "Monopolise your life. Your intelligent email assistant is here",
    images: "https://mailpoly.vercel.app/preview.png",
  },
  metadataBase: new URL("https://mailpoly.vercel.app/"),
  alternates: {
    canonical: "https://mailpoly.vercel.app/",
  },
  other: {
    "color-scheme": "light only",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}

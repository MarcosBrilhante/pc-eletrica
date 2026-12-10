import type { Metadata, Viewport } from "next";
import { Zilla_Slab, Zilla_Slab_Highlight, Rethink_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Zilla Slab: a friendly slab with the weight of wood type; Highlight is its inverted woodblock cut for the wordmark.
const zilla = Zilla_Slab({ variable: "--font-zilla", subsets: ["latin"], weight: ["400", "500"] });
const zillaHl = Zilla_Slab_Highlight({ variable: "--font-zilla-hl", subsets: ["latin"], weight: ["700"] });
const rethink = Rethink_Sans({ variable: "--font-rethink", subsets: ["latin"], weight: ["400", "500"] });

const title = "PC Elétrica · Eletricista na Grande Recife";
const description =
  "Eletricista para casas, condomínios e lojas na Região Metropolitana do Recife há mais de 10 anos. Instalação, quadro de disjuntores, iluminação e manutenção, com garantia.";

export const metadata: Metadata = {
  metadataBase: new URL("https://marcosbrilhante.github.io/pc-eletrica/"),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "pt_BR", images: ["share.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["share.jpg"] },
  icons: { icon: "icon.svg" },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#0e1111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-type="service"
      data-radius="sharp"
      data-buttons="arrow"
      className={`${zilla.variable} ${zillaHl.variable} ${rethink.variable} antialiased`}
    >
      <head>
        {/* marks the page as entering (the hero's GSAP entrance); no CSS depends on it */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter')" }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

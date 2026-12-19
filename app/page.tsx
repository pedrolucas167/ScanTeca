import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { getCatalog } from "@/modules/library";
import Catalog from "./Catalog";
import LandingPage from "./LandingPage";
import { measureServerTask } from "@/lib/server-timing";


const homeTitle = "Scanteca — catalogue seus livros por ISBN e organize sua biblioteca pessoal";
const homeDescription =
  "Catalogue seus livros físicos escaneando o código de barras ISBN, organize sua estante e biblioteca pessoal, acompanhe sua jornada de leitura e converse com o seu acervo pelo Oráculo. Gratuito, sem cartão.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Scanteca",
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Scanteca — biblioteca pessoal com catálogo de livros por ISBN",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: homeTitle,
    description: homeDescription,
    images: ["/android-chrome-512x512.png"],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Scanteca",
  url: "https://scanteca.vercel.app/",
  description: homeDescription,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web, Android, iOS",
  inLanguage: "pt-BR",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "BRL",
  },
  featureList: [
    "Catálogo de livros físicos por ISBN com scanner de código de barras",
    "Organização da biblioteca pessoal e da estante",
    "Jornada de leitura com progresso e diário",
    "Oráculo para conversar com o acervo usando inteligência artificial",
  ],
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const { userId } = await measureServerTask("page.auth", () => auth());

  if (!userId) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
        />
        <LandingPage />
      </>
    );
  }

  const { books: bookList, setting } = await getCatalog(userId);

  return (
    <Catalog
      books={bookList}
      libraryName={setting.name}
      shareEnabled={setting.shareEnabled}
      shareId={setting.shareId}
    />
  );
}

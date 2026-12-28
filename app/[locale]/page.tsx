import type { SiteLocale } from "@/lib/i18n/config";

// Metadata + SEO
import type { Metadata } from "next";
import { getSeoAlternates } from "@/lib/seo/metadata";

import { notFound } from "next/navigation";

import {

  isSiteLocale,

} from "@/lib/i18n/config";

import { HomeHero } from "@/components/home/HomeHero";
import { HomeWhy } from "@/components/home/HomeWhy";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { HomeStats } from "@/components/home/HomeStats";
import { HomeFunding } from "@/components/home/HomeFunding";


type HomePageProps = {
  params: Promise<{
    locale: SiteLocale;
  }>;
};


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isSiteLocale(locale)) notFound();

  return {
  alternates: getSeoAlternates("home", locale),
  }
}


export default async function HomePage({
  params,
}: HomePageProps) {
  const { locale } = await params;

return (
  <>
    <HomeHero locale={locale} />
    <HomeWhy locale={locale} />
    <HomeFeatures locale={locale} />
    <HomeFunding locale={locale} />
    <HomeStats locale={locale} />
  </>
)
}
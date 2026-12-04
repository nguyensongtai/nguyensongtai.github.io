import type { MetadataRoute } from "next";
import { BRIEF_PATH } from "@/content";
import { profile } from "@/content/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = { en: `${profile.url}/`, vi: `${profile.url}/vi` };
  const brief = { en: profile.url + BRIEF_PATH.en, vi: profile.url + BRIEF_PATH.vi };
  return [
    { url: home.en, changeFrequency: "monthly", priority: 1, alternates: { languages: home } },
    { url: home.vi, changeFrequency: "monthly", priority: 0.9, alternates: { languages: home } },
    { url: brief.en, changeFrequency: "monthly", priority: 0.8, alternates: { languages: brief } },
    { url: brief.vi, changeFrequency: "monthly", priority: 0.7, alternates: { languages: brief } },
  ];
}

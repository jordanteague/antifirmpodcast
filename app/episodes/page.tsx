import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/data/site";
import { categoryStyle } from "@/lib/categories";
import { episodeHref, episodeLabel, formatDate, getEpisodes } from "@/lib/episodes";

export const metadata: Metadata = {
  title: `All episodes · ${site.name}`,
  description: "Every ANTIFIRM episode, newest first.",
};

export default async function EpisodesPage() {
  const { all } = await getEpisodes();
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="container-page border-b border-rule py-14 md:py-16">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-black uppercase leading-[0.95] [font-stretch:75%]">
            All episodes
          </h1>
          <p className="label mt-4 text-text-secondary">
            {all.length} episodes · newest first
          </p>
        </div>
        <ol className="container-page grid gap-10 py-12 md:py-14">
          {all.map((ep) => {
            const category = categoryStyle(ep.category);
            return (
              <li key={ep.id}>
                <a href={episodeHref(ep)} className="group grid gap-5 sm:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] sm:items-center sm:gap-8">
                  <span className={`relative block border border-rule border-b-2 ${category.rule} ${category.hoverBorder}`}>
                    <Image
                      src={ep.artwork}
                      alt=""
                      width={640}
                      height={360}
                      sizes="(min-width: 640px) 18rem, 90vw"
                      className="aspect-video h-auto w-full object-cover"
                    />
                  </span>
                  <span className="grid gap-2">
                    <span className="label text-[0.72rem] text-text-secondary">
                      {episodeLabel(ep)}
                      <span aria-hidden="true"> · </span>
                      <time dateTime={ep.publishedAt}>{formatDate(ep.publishedAt)}</time>
                      {ep.duration && (
                        <>
                          <span aria-hidden="true"> · </span>
                          {ep.duration}
                        </>
                      )}
                    </span>
                    <span className={`font-display text-[clamp(1.6rem,3vw,2.3rem)] font-black uppercase leading-[0.95] [font-stretch:75%] transition-colors ${category.hoverText}`}>
                      {ep.title}
                    </span>
                    {ep.description && (
                      <span className="line-clamp-2 max-w-[62ch] text-text-secondary">{ep.description}</span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}

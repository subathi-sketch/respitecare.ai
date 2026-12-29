"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import { Heading } from "@/components/primitives/heading";
import { Text } from "@/components/primitives/text";
import { Stack } from "@/components/primitives/stack";
import { Image } from "@/components/primitives/image";

export type BrowserPost = {
  id: number;
  href: string;
  title: string;
  dek: string | null;
  dateLabel: string;
  authorName: string;
  topicName: string | null;
  topicSlugs: string[];
  image: { src: string; alt: string } | null;
};

export type BrowserTopic = { slug: string; name: string };

/**
 * Client island: topic filter + search + "read more" pagination over the article
 * storyboard. Everything else on the page is server rendered.
 */
export function JournalBrowser({
  posts,
  topics,
  initialVisible = 4,
  step = 4,
}: {
  posts: BrowserPost[];
  topics: BrowserTopic[];
  initialVisible?: number;
  step?: number;
}) {
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(initialVisible);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      if (selectedTopicSlug && !post.topicSlugs.includes(selectedTopicSlug)) return false;
      const query = searchQuery.trim().toLowerCase();
      if (query !== "") {
        const matchesTitle = post.title.toLowerCase().includes(query);
        const matchesDek = post.dek?.toLowerCase().includes(query) ?? false;
        if (!matchesTitle && !matchesDek) return false;
      }
      return true;
    });
  }, [posts, selectedTopicSlug, searchQuery]);

  const displayed = filtered.slice(0, visibleCount);

  const handleTopicClick = (slug: string | null) => {
    setSelectedTopicSlug(slug);
    setVisibleCount(initialVisible);
  };

  return (
    <>
      {/* ================= SYSTEM CATEGORIZATION & SEARCH ================= */}
      <section className="mb-14 pt-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
            Inspirational Library
          </span>
          <h2 className="font-display font-black text-2xl text-stone-950 tracking-tight">
            The Caregiver Journal
          </h2>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap items-center gap-4 w-full lg:w-auto">
          {/* Topic categories carousel */}
          <div className="flex items-center gap-1 bg-stone-100/60 border border-stone-200/40 p-1.5 rounded-[2rem] shadow-inner overflow-x-auto no-scrollbar max-w-full">
            <button
              onClick={() => handleTopicClick(null)}
              aria-pressed={selectedTopicSlug === null}
              className={`px-5 py-2.5 rounded-2xl text-[9px] font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                selectedTopicSlug === null
                  ? "bg-white text-stone-950 shadow-sm border border-stone-200/40 font-black"
                  : "bg-transparent text-stone-600 hover:text-stone-900"
              }`}
            >
              All Insights
            </button>
            {topics.map((topic) => (
              <button
                key={topic.slug}
                onClick={() => handleTopicClick(topic.slug)}
                aria-pressed={selectedTopicSlug === topic.slug}
                className={`px-5 py-2.5 rounded-2xl text-[9px] font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  selectedTopicSlug === topic.slug
                    ? "bg-white text-stone-950 shadow-sm border border-stone-200/40 font-black"
                    : "bg-transparent text-stone-600 hover:text-stone-900"
                }`}
              >
                {topic.name}
              </button>
            ))}
          </div>

          {/* Structured Search input */}
          <div className="relative w-full lg:max-w-[16rem] group">
            <div className="relative flex items-center bg-white border border-stone-200/60 rounded-full px-4 py-2 shadow-sm group-focus-within:border-primary/50 group-focus-within:shadow-md transition-all duration-300">
              <Search className="w-3.5 h-3.5 text-stone-600 mr-2 flex-shrink-0 group-focus-within:text-primary" />
              <input
                type="text"
                placeholder="Search journal..."
                aria-label="Search the caregiver journal"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(initialVisible);
                }}
                className="w-full text-xs text-stone-800 placeholder-stone-400 bg-transparent focus:outline-none font-light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= ASYMMETRIC STAGGERED DUAL-COLUMN STORYBOARD ================= */}
      <section className="mb-12 lg:mb-24 w-full">
        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            {displayed.map((post) => (
              <article
                key={post.id}
                className="flex flex-col sm:flex-row bg-white rounded-[2.25rem] border border-stone-200/40 hover:border-primary/25 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-500 overflow-hidden relative group"
              >
                {/* High-contrast brand left highlight vertical bar */}
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-primary" />

                {/* Left column visual image anchor */}
                <div className="sm:w-[38%] aspect-video sm:aspect-auto relative overflow-hidden bg-stone-100 flex-shrink-0">
                  {post.image ? (
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 30vw"
                      className="object-cover transition-transform duration-[1000ms] group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-stone-50 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-stone-300" />
                    </div>
                  )}
                </div>

                {/* Right column structured content area */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow pl-8 sm:pl-10">
                  <div>
                    <span className="text-[9px] text-stone-600 font-extrabold uppercase tracking-widest mb-2 block">
                      {post.dateLabel}
                    </span>
                    <Link href={post.href}>
                      <h3 className="font-display font-black text-base md:text-lg text-stone-950 leading-snug hover:text-primary transition-colors cursor-pointer group-hover:text-primary tracking-tight">
                        {post.title}
                      </h3>
                    </Link>
                    {post.dek && (
                      <p className="text-stone-600 text-body-sm font-normal leading-relaxed mt-2 line-clamp-2">
                        {post.dek}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-6">
                    <span className="text-[10px] text-stone-600 font-bold">{post.authorName}</span>
                    <span className="text-[9px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2.5 py-1 rounded-full border border-primary/10">
                      {post.topicName ?? "Insight"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white/50 border border-stone-200/50 rounded-[2.5rem] p-12 md:p-16 text-center shadow-sm max-w-full backdrop-blur-sm">
            <Stack direction="column" gap="md" align="center" className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-2xl mb-4">
                📭
              </div>
              <Heading
                level={3}
                size="md"
                weight="medium"
                className="text-stone-800 font-bold font-display text-lg"
              >
                No articles found
              </Heading>
              <Text
                size="sm"
                color="muted"
                className="max-w-[28rem] mx-auto text-stone-600 font-light mt-1"
              >
                We couldn&apos;t find any articles matching your filters. Try selecting another topic
                or clearing your search.
              </Text>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-6 text-[10px] font-black text-primary hover:opacity-85 transition-opacity uppercase tracking-[0.15em] bg-primary/10 px-6 py-3 rounded-xl cursor-pointer border border-primary/20"
                >
                  Clear Search Query
                </button>
              )}
            </Stack>
          </div>
        )}

        {/* Storyboard pagination buttons */}
        {filtered.length > displayed.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + step)}
              className="inline-flex items-center gap-2 border border-stone-200 px-8 py-4.5 rounded-2xl text-xs font-bold uppercase tracking-widest text-stone-700 bg-white shadow-sm hover:border-primary hover:text-primary hover:shadow-md hover:translate-y-[-1px] transition-all cursor-pointer duration-300"
            >
              <span>Read More Articles</span>
              <span className="text-[10px]">▼</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}

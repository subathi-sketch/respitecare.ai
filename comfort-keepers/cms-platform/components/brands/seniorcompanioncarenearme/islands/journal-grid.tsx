"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Sparkles, User } from "lucide-react";
import { Image } from "@/components/primitives/image";

export type JournalPost = {
  id: number;
  href: string;
  title: string;
  dek: string | null;
  dateLabel: string;
  authorName: string;
  topicName: string | null;
  image: { src: string; alt: string } | null;
};

/**
 * Client island: only the article grid + "read more" pagination needs JS.
 * Server components render everything above it.
 */
export function JournalGrid({
  posts,
  initialVisible = 5,
  step = 3,
}: {
  posts: JournalPost[];
  initialVisible?: number;
  step?: number;
}) {
  const [visibleCount, setVisibleCount] = useState(initialVisible);
  const displayed = posts.slice(0, visibleCount);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
        {displayed.map((post, idx) => {
          // Highlight the middle card on large screens for an editorial pick look
          const isFeatured = idx === 1;

          return (
            <article
              key={post.id}
              className={`flex flex-col rounded-[2.5rem] border overflow-hidden transition-all duration-500 group relative ${
                isFeatured
                  ? "bg-[#FAF7F2]/60 border-primary/30 shadow-md hover:shadow-xl hover:translate-y-[-6px]"
                  : "bg-white border-stone-200/40 hover:border-primary/20 hover:shadow-xl hover:translate-y-[-6px]"
              }`}
            >
              {/* Visual Card Top Image */}
              <div className="aspect-[16/10] relative overflow-hidden bg-stone-100 flex-shrink-0">
                {isFeatured && (
                  <span className="absolute top-4 left-4 z-20 inline-flex items-center gap-1 bg-primary text-primary-fg font-black uppercase text-[8px] tracking-widest px-3 py-1 rounded-full shadow-sm">
                    <Sparkles className="w-2.5 h-2.5" /> Editor&apos;s Pick
                  </span>
                )}

                {post.image ? (
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-stone-50 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-stone-300" />
                  </div>
                )}
              </div>

              {/* Card Content Area */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                <div>
                  {/* Meta information row */}
                  <div className="flex items-center gap-2 mb-3.5">
                    <span className="text-[9px] text-stone-600 font-extrabold uppercase tracking-widest">
                      {post.dateLabel}
                    </span>
                    {post.topicName && (
                      <>
                        <span className="text-stone-300 text-[10px]">·</span>
                        <span className="text-[9px] font-black uppercase text-primary tracking-wider bg-primary/5 px-2.5 py-0.5 rounded-full border border-primary/10">
                          {post.topicName}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Title link */}
                  <Link href={post.href}>
                    <h3 className="font-display font-black text-lg md:text-xl text-stone-900 leading-snug hover:text-primary transition-colors cursor-pointer group-hover:text-primary tracking-tight">
                      {post.title}
                    </h3>
                  </Link>

                  {/* Description/Dek snippet */}
                  {post.dek && (
                    <p className="text-stone-600 text-xs font-light leading-relaxed mt-3 line-clamp-3">
                      {post.dek}
                    </p>
                  )}
                </div>

                {/* Author credentials footer */}
                <div className="flex items-center justify-between pt-5 border-t border-stone-200/50 mt-8">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <User className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-[10px] text-stone-600 font-bold">{post.authorName}</span>
                  </div>
                  <span className="text-[9px] text-stone-600 uppercase tracking-widest">
                    5 min read
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Load more action button */}
      {posts.length > displayed.length && (
        <div className="flex justify-center mt-16">
          <button
            onClick={() => setVisibleCount((prev) => prev + step)}
            className="inline-flex items-center gap-2 border border-stone-200 px-8 py-4.5 rounded-2xl text-xs font-bold uppercase tracking-widest text-stone-700 bg-white shadow-sm hover:border-primary hover:text-primary hover:shadow-md hover:translate-y-[-1px] transition-all cursor-pointer duration-300"
          >
            <span>Read More Stories</span>
            <span className="text-[10px]">▼</span>
          </button>
        </div>
      )}
    </>
  );
}

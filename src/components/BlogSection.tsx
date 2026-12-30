import { useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import {
  BLOG_POSTS,
  type BlogArticle,
  type FilterBlogCategory,
} from '../data/content';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Motion';

const BLOG_CATEGORIES: FilterBlogCategory[] = [
  'All',
  'Embedded Testing',
  'Frameworks',
  'Excel Automation',
];

interface BlogSectionProps {
  selectedArticle: BlogArticle | null;
  onSelectArticle: (article: BlogArticle | null) => void;
}

export function BlogSection({
  selectedArticle,
  onSelectArticle,
}: BlogSectionProps) {
  const [category, setCategory] = useState<FilterBlogCategory>('All');

  const filteredPosts =
    category === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  const featuredPost = filteredPosts.find((p) => p.image) || filteredPosts[0];
  const secondaryPosts = filteredPosts.filter((p) => p.id !== featuredPost?.id);

  return (
    <section
      id="insights"
      className="py-20 lg:py-28 border-b border-[#DCDFE6] dark:border-[#222630]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2D7A00] dark:text-[#A3FF12] mb-2">
              Technical Insights
            </p>
            <h2 className="font-display font-bold tracking-tight text-[#111318] dark:text-[#F5F7FA] text-3xl lg:text-[2.5rem] leading-[1.12]">
              Field notes from test benches and enterprise spreadsheets.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter insights by topic"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#ECEEF2] dark:bg-[#15171C] self-start lg:self-auto"
          >
            {BLOG_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] dark:bg-[#262A34] text-[#111318] dark:text-[#F5F7FA] shadow-sm'
                      : 'text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Featured article */}
          {featuredPost && (
            <article
              key={`${category}-${featuredPost.id}`}
              onClick={() => onSelectArticle(featuredPost)}
              className={`nt-card-enter nt-card-lift group cursor-pointer rounded-xl border border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF] dark:bg-[#15171C] overflow-hidden hover:border-[#2D7A00]/60 dark:hover:border-[#A3FF12]/60 ${
                secondaryPosts.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              {featuredPost.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1D2027]">
                  <ResilientImage
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt || featuredPost.title}
                    fallbackLabel={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] mb-3">
                  <span className="font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{featuredPost.readTime}</span>
                </div>

                <h3 className="font-display font-semibold text-2xl leading-snug tracking-tight text-[#111318] dark:text-[#F5F7FA] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors">
                  {featuredPost.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                  {featuredPost.excerpt}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArticle(featuredPost);
                  }}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] dark:text-[#F3F4F6] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors cursor-pointer"
                >
                  Read Article
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          )}

          {/* Secondary typographic list */}
          {secondaryPosts.length > 0 && (
            <div className="lg:col-span-6 divide-y divide-[#DCDFE6] dark:divide-[#262A33] border-y border-[#DCDFE6] dark:border-[#262A33]">
              {secondaryPosts.map((post, idx) => (
                <article
                  key={`${category}-${post.id}`}
                  style={{ animationDelay: `${(idx + 1) * 70}ms` }}
                  onClick={() => onSelectArticle(post)}
                  className="nt-card-enter group cursor-pointer py-7 first:pt-6 last:pb-6 flex flex-col gap-2.5 transition-transform duration-200 hover:translate-x-1"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF]">
                    <span className="font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.readTime}</span>
                  </div>

                  <h3 className="font-display font-semibold text-xl leading-snug tracking-tight text-[#111318] dark:text-[#F5F7FA] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#525866] dark:text-[#9CA3AF]">
                    {post.excerpt}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectArticle(post);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111318] dark:text-[#E5E7EB] group-hover:text-[#2D7A00] dark:group-hover:text-[#A3FF12] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      Read Insight
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="nt-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
          onClick={() => onSelectArticle(null)}
        >
          <div
            className="nt-modal-panel relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#FFFFFF] dark:bg-[#13151A] text-[#111318] dark:text-[#F3F4F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DCDFE6] dark:border-[#262A33] bg-[#FFFFFF]/95 dark:bg-[#13151A]/95 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs text-[#525866] dark:text-[#9CA3AF] truncate">
                <span className="font-medium text-[#2D7A00] dark:text-[#A3FF12]">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{selectedArticle.date}</span>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => onSelectArticle(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <article className="p-6 sm:p-8 lg:p-10 space-y-7">
              <header>
                <h3
                  id="blog-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-tight"
                >
                  {selectedArticle.title}
                </h3>
                <p className="mt-3 text-sm text-[#525866] dark:text-[#9CA3AF]">
                  By {selectedArticle.author}
                </p>
              </header>

              {selectedArticle.image && (
                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-[#DCDFE6] dark:border-[#262A33]">
                  <ResilientImage
                    src={selectedArticle.image}
                    alt={selectedArticle.imageAlt || selectedArticle.title}
                    fallbackLabel={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-6">
                {selectedArticle.sections.map((sec) => (
                  <section key={sec.heading} className="space-y-3">
                    <h4 className="font-display font-semibold text-xl tracking-tight text-[#111318] dark:text-[#F5F7FA]">
                      {sec.heading}
                    </h4>
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-[15px] leading-[1.72] text-[#3F4552] dark:text-[#CBD2DF]"
                      >
                        {p}
                      </p>
                    ))}
                    {sec.code && (
                      <div className="mt-4 rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#111318] overflow-hidden">
                        <div className="px-4 py-2 border-b border-[#262A33] text-xs font-mono text-[#9CA3AF]">
                          {sec.code.label}
                        </div>
                        <pre className="p-4 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-[#E5E7EB]">
                          <code>{sec.code.snippet}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="rounded-lg border border-[#DCDFE6] dark:border-[#2A2F3A] bg-[#F4F5F7] dark:bg-[#191C23] p-5">
                <p className="text-xs font-semibold text-[#2D7A00] dark:text-[#A3FF12] mb-1">
                  Key Takeaway
                </p>
                <p className="text-sm leading-relaxed text-[#111318] dark:text-[#F3F4F6]">
                  {selectedArticle.takeaway}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectArticle(null)}
                  className="px-4 py-2.5 text-sm font-medium rounded-md border border-[#DCDFE6] dark:border-[#2A2F3A] hover:bg-[#ECEEF2] dark:hover:bg-[#1E222B] transition-colors cursor-pointer"
                >
                  Close Reader
                </button>
                <a
                  href="#contact"
                  onClick={() => onSelectArticle(null)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] transition-colors"
                >
                  Ask Our Engineers
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}

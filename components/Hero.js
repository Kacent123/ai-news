import Link from 'next/link';

export default function Hero({ article }) {
  const hasArticle = article && article.link;

  const title = article?.title || 'The Future of AI: How Machine Learning is Transforming Technology';
  const author = article?.author || 'AI News Team';
  const publishedAt = article?.publishedAt;
  const readTime = article?.readTime || '5 min read';

  const content = (
    <section className="w-full bg-black py-12 px-12 pb-8 flex flex-col gap-6">
      <div className="bg-white rounded-[20px] inline-flex gap-2 py-2 px-4 w-fit">
        <span className="text-black font-outfit text-[11px] font-bold">
          FEATURED
        </span>
      </div>

      <h2 className="text-white text-[48px] font-outfit font-extrabold leading-[1.1]">
        {title}
      </h2>

      <div className="flex gap-6">
        <span className="text-zinc-400 font-inter text-sm font-medium">
          {publishedAt ? new Date(publishedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          }) : 'Feb 3, 2026'}
        </span>
        <span className="text-zinc-400 font-inter text-sm font-medium">
          By {author}
        </span>
        <span className="text-zinc-400 font-inter text-sm font-medium">
          {readTime}
        </span>
      </div>
    </section>
  );

  // 如果有文章链接，包装成 Link 组件
  if (hasArticle) {
    return (
      <Link
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block hover:opacity-90 transition-opacity"
      >
        {content}
      </Link>
    );
  }

  return content;
}

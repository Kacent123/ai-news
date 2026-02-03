export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  const categories = ['All', 'AI Technology', 'AI Industry', 'Design Systems', 'Tools'];

  return (
    <div className="w-full py-0 px-12 pb-6 pt-0 flex gap-3 items-center">
      <span className="text-black font-outfit text-sm font-semibold">Browse:</span>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`rounded-[20px] py-2.5 px-5 font-outfit text-sm font-semibold transition-colors ${
            activeCategory === cat
              ? 'bg-black text-white'
              : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

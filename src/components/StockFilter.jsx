export default function StockFilter({ search, setSearch }) {
  return (
    <div className="mb-6 w-full max-w-md"> 
      <label htmlFor="stock-search" className="sr-only">
        Search Inventory
      </label>
      <input
        id="stock-search"
        type="text"
        placeholder="Search by name, SKU, or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          bg-white
          border border-slate-300
          rounded-xl
          px-4 py-2
          shadow-sm
          outline-none
          focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400
          transition-all
        "
      />
    </div>
  );
}
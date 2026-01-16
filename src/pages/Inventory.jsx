import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import ProductForm from "../components/ProductForm";
import StockBadge from "../components/StockBadge";
import StockFilter from "../components/StockFilter";
import { deleteProduct } from "../Slices/InventorySlice";


export default function Inventory() {
  const products = useSelector((state) => state.inventory.products);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const filtered = products.filter((p) => {
    const query = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query) ||
      p.category?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-8 pt-16">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter text-slate-900">Inventory Manager</h2>
            <p className="text-slate-500 font-medium">Manage and track your catalog.</p>
          </div>
          <StockFilter search={search} setSearch={setSearch} />
        </header>

        <section className="mb-12">
          <ProductForm
            editingProduct={editingProduct}
            clearEdit={() => setEditingProduct(null)}
          />
        </section>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-4 py-6 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Product</th>
                <th className="px-4 py-6 text-left text-xs font-bold uppercase tracking-widest text-slate-400">SKU</th>
                <th className="px-4 py-6 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Qty</th>
                <th className="px-4 py-6 text-left text-xs font-bold uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-4 py-6 text-right text-xs font-bold uppercase tracking-widest text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((p) => (
                <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-6 font-semibold text-slate-900">{p.name}</td>
                  <td className="px-4 py-6 text-slate-500 font-mono text-sm">{p.sku}</td>
                  <td className="px-4 py-6 font-medium text-slate-700">{p.quantity}</td>
                  <td className="px-4 py-6">
                    <StockBadge quantity={p.quantity} />
                  </td>
                  <td className="px-4 py-6 text-right space-x-4">
                    <button
                      onClick={() => setEditingProduct(p)}
                      className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => dispatch(deleteProduct(p.id))}
                      className="text-sm font-semibold text-slate-400 hover:text-red-500 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-400 font-medium">No results found.</p>
            </div>
          )}
        </div>
      </main>
     
    </div>
  );
}
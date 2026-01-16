import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct } from "../Slices/InventorySlice";

export default function ProductForm({ editingProduct, clearEdit }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    id: null,
    name: "",
    sku: "",
    category: "",
    price: "",
    quantity: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    } else {
      setForm({ id: null, name: "", sku: "", category: "", price: "", quantity: "" });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.id) {
      dispatch(updateProduct(form));
      clearEdit();
    } else {
      dispatch(
        addProduct({
          id: Date.now(), 
          name: form.name,
          sku: form.sku,
          category: form.category,
          price: Number(form.price),
          quantity: Number(form.quantity),
        })
      );
    }

    setForm({ id: null, name: "", sku: "", category: "", price: "", quantity: "" });
  };

  const inputStyles = `
    w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 
    text-slate-900 placeholder-slate-400 outline-none transition-all duration-200
    focus:bg-white focus:ring-2 focus:ring-slate-900 focus:border-transparent
  `;

  const labelStyles = `
    text-[11px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-1 block
  `;

  return (
    <section className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
        <header className="mb-8">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">
            {form.id ? "Edit Product Details" : "Register New Product"}
          </h3>
          <p className="text-slate-500 text-sm font-medium mt-1">
            Fill in the details to update your global inventory.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={labelStyles}>Product Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter product name"
                className={inputStyles}
                required
              />
            </div>

            <div>
              <label className={labelStyles}>SKU Number</label>
              <input
                name="sku"
                value={form.sku}
                onChange={handleChange}
                placeholder="Enter the model number"
                className={inputStyles}
                required
              />
            </div>

            <div>
              <label className={labelStyles}>Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Type of product"
                className={inputStyles}
                required
              />
            </div>

            <div>
              <label className={labelStyles}>Unit Price</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="In INR "
                className={inputStyles}
                required
              />
            </div>

            <div>
              <label className={labelStyles}>Initial Stock</label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="Stock Quantity"
                className={inputStyles}
                required
              />
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
            >
              {form.id ? "Save Changes" : "Add to Inventory"}
            </button>

            {form.id && (
              <button
                type="button"
                onClick={() => {
                  setForm({ id: null, name: "", sku: "", category: "", price: "", quantity: "" });
                  clearEdit();
                }}
                className="px-8 py-3 rounded-full bg-slate-100 text-slate-600 font-semibold text-sm hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
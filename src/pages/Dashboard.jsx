import { useSelector } from "react-redux";


export default function Dashboard() {
  const products = useSelector((state) => state.inventory.products);
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.quantity <= 10).length;
  const totalStock = products.reduce((s, p) => s + Number(p.quantity || 0), 0);

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-6xl mx-auto px-8 pt-20">
        <div className="mb-16">
          <h1 className="text-5xl font-bold tracking-tighter text-slate-900">
            Inventory Dashboard
          </h1>
          <p className="text-xl text-slate-500 mt-4 font-medium">
            Overview of the product stock
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: "Total Products", value: totalProducts, color: "text-slate-900" },
            { label: "Total Stock Units", value: totalStock, color: "text-slate-900" },
            { label: "Low Stock Alerts", value: lowStock, color: "text-red-500" },
          ].map((stat, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500">
              <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
                {stat.label}
              </p>
              <p className={`text-6xl font-bold mt-4 tracking-tighter ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-10 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-2">Stock Health Summary</h3>
            <p className="text-slate-400 max-w-md">
              You currently have <span className="text-red-400 font-bold">{lowStock}</span> items 
              requiring immediate attention.
            </p>
          </div>
          
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </div>
      </main>
      
    </div>
  );
}
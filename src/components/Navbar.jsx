import { NavLink } from "react-router-dom";
import { LiaWarehouseSolid } from "react-icons/lia";
import { MdOutlineInventory } from "react-icons/md";

export default function Navbar() {
  const linkClass = "p-2 rounded-full transition-all duration-300 hover:bg-slate-100";
  const activeClass = "bg-slate-900 text-white hover:bg-slate-800 shadow-lg scale-110";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-slate-200/50 h-16 flex items-center justify-between px-8">
      <div className="flex items-center gap-2">
        
        <span className="font-semibold tracking-tight text-slate-900">STOCK</span>
      </div>

      <nav className="flex gap-6 items-center">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : "text-slate-500"}`}
        >
          <LiaWarehouseSolid size={22} />
        </NavLink>

        <NavLink
          to="/inventory"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : "text-slate-500"}`}
        >
          <MdOutlineInventory size={22} />
        </NavLink>
      </nav>
    </header>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Cpu, Menu, X, User, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onCartOpen }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/90 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Cpu size={26} />
          <span>Device Shop</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="text-slate-300 hover:text-primary transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-slate-300 flex items-center gap-1">
                <User size={16} /> {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-slate-400 hover:text-red-400 transition-colors"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="text-slate-300 hover:text-primary transition-colors">Login</Link>
              <Link to="/register" className="bg-primary text-white px-4 py-1.5 rounded-lg hover:bg-indigo-500 transition-colors">
                Register
              </Link>
            </div>
          )}
          <button
            onClick={onCartOpen}
            className="relative p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button onClick={onCartOpen} className="relative p-2 bg-white/10 rounded-lg">
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 bg-white/10 rounded-lg">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-dark border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)} className="text-slate-300 hover:text-primary">
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <span className="text-slate-400 text-sm">Logged in as {user.name}</span>
              <button onClick={handleLogout} className="text-red-400 text-left">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-slate-300">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="text-slate-300">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
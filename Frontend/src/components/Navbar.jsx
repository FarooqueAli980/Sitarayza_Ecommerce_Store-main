import React, { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingCart, Search, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "@/app/slices/cartSlice";
import { openCart } from "@/app/slices/uiSlice";

export default function Navbar({ onSearch = () => {} }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector(selectCartCount);

  const close = () => setOpen(false);

  // Load auth state from localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminFlag = localStorage.getItem("isAdmin") === "true";
    if (token) {
      setIsLoggedIn(true);
      setIsAdmin(adminFlag);
    } else {
      setIsLoggedIn(false);
      setIsAdmin(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isAdmin");
    setIsLoggedIn(false);
    setIsAdmin(false);
    navigate("/login");
  };

  const navLinkBase =
    "px-3 py-2 text-sm font-medium rounded-md transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--accent)]";
  const navLinkActive = "text-[var(--accent)] bg-[var(--tint)]";
  const navLinkIdle = "text-white hover:text-blue-400";

  const Item = ({ to, children }) => (
    <NavLink
      to={to}
      onClick={close}
      className={({ isActive }) =>
        `${navLinkBase} ${isActive ? navLinkActive : navLinkIdle}`
      }
    >
      {children}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-[var(--brand)] text-white border-[var(--border)]/0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 rounded-md hover:bg-[var(--tint)] text-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              to="/"
              className="flex items-center gap-2 font-semibold tracking-tight text-white"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[var(--brand)]">
                S
              </span>
              <span className="text-lg">Sitarayza</span>
            </Link>
          </div>

          {/* Middle: Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <Item to="/">Home</Item>
            <Item to="/shop">Shop</Item>
            <Item to="/men">Men</Item>
            <Item to="/women">Women</Item>
            <Item to="/kids">Kids</Item>
            {isLoggedIn && isAdmin && (
              <Item to="/admin">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> Admin
                </span>
              </Item>
            )}
          </nav>

          {/* Right: search + cart + auth buttons */}
          <div className="flex items-center gap-2">
            {/* Desktop search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (q.trim()) {
                  navigate(`/search?q=${encodeURIComponent(q.trim())}`);
                  setQ("");
                }
              }}
              className="hidden md:flex items-center"
            >
              <div className="flex items-center gap-1 rounded-xl border px-3 py-2 bg-white border-gray-300 focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  id="site-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products…"
                  className="w-44 lg:w-64 bg-transparent text-sm outline-none placeholder:text-gray-400 text-black font-medium"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="p-1 hover:bg-gray-100 rounded transition flex items-center justify-center"
                  aria-label="Search"
                  title="Search products"
                >
                  <Search className="h-5 w-5 text-blue-600" />
                </button>
              </div>
            </form>

            {/* Cart */}
            <button
              onClick={() => dispatch(openCart())}
              className="relative p-2 rounded-md hover:bg-[var(--tint)] text-white focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              aria-label="Open cart"
              title="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[11px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth buttons */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded-full bg-red-500 text-white text-sm hover:bg-red-600"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1 rounded-full bg-[var(--accent)] text-white text-sm hover:bg-[var(--accent-hover)]"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-3 py-1 rounded-full bg-[var(--tint)] text-white text-sm hover:bg-[var(--tint-hover)]"
                >
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={close}
            aria-hidden="true"
          />
          <aside className="absolute left-0 top-0 h-full w-[88%] max-w-sm bg-[var(--brand)] text-white shadow-xl">
            <div className="flex items-center justify-between border-b px-4 py-3 border-[var(--border)]">
              <span className="font-semibold">Menu</span>
              <button
                onClick={close}
                className="p-2 rounded-md hover:bg-[var(--tint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 px-2">
              <Item to="/">Home</Item>
              <Item to="/shop">Shop</Item>
              <Item to="/men">Men</Item>
              <Item to="/women">Women</Item>
              <Item to="/kids">Kids</Item>
              {isLoggedIn && isAdmin && <Item to="/admin">Admin</Item>}

              {isLoggedIn ? (
                <button
                  onClick={() => {
                    handleLogout();
                    close();
                  }}
                  className="px-3 py-1 mt-2 rounded-full bg-red-500 text-white text-sm hover:bg-red-600"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={close}
                    className="px-3 py-1 mt-2 rounded-full bg-[var(--accent)] text-white text-sm hover:bg-[var(--accent-hover)]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={close}
                    className="px-3 py-1 mt-2 rounded-full bg-[var(--tint)] text-white text-sm hover:bg-[var(--tint-hover)]"
                  >
                    Signup
                  </Link>
                </>
              )}

              {/* Mobile search */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (q.trim()) {
                    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
                    setQ("");
                    close();
                  }
                }}
                className="mt-3 flex items-center"
              >
                <div className="flex items-center gap-1 rounded-lg border px-3 py-2 bg-white border-gray-300 w-full focus-within:ring-2 focus-within:ring-blue-500">
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search products…"
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 text-black font-medium"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    className="p-1 hover:bg-gray-100 rounded transition flex items-center justify-center"
                    aria-label="Search"
                    title="Search products"
                  >
                    <Search className="h-5 w-5 text-blue-600" />
                  </button>
                </div>
              </form>
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}

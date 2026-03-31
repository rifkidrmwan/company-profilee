import { NavLink, useNavigate } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/teams", label: "Teams" },
  { to: "/blog", label: "Blog" },
  { to: "/create-blog", label: "Create Blog" },
];

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName") || "Admin";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="border-b border-white/10 bg-[#07112a] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-full border border-white/20">
            <img
              src="/logo.png"
              alt="logo"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <div className="text-sm font-extrabold text-white">
              Porsche Showroom
            </div>
            <div className="text-[11px] text-white/70">
              Luxury Performance
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "bg-white text-[#07112a]"
                    : "text-white/80 hover:bg-white/10"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-white">
                {userName}
              </div>
              <button
                onClick={handleLogout}
                className="rounded-xl bg-red-500 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-red-400"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#07112a] transition hover:bg-white/90"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
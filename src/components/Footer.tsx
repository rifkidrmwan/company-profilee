import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10 bg-[#020b2d]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 text-sm text-white/80 md:flex-row md:items-center">
        <div>
          <div className="font-extrabold text-white">Nexora Studio</div>
          <div className="mt-1 text-xs text-white/60">
            © 2026 Nexora Studio. All rights reserved.
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/teams">Teams</Link>
          <Link to="/blog">Blog</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
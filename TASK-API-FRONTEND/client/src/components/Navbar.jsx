import { Link } from "react-router-dom";
import { FaTasks } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200">
      <div className="container flex items-center justify-between h-20">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-600 text-white">
            <FaTasks size={18} />
          </div>
          <span className="text-xl font-bold">
            Task<span className="text-indigo-600">Flow</span>
          </span>
        </div>

        {/* Nav */}
        <nav className="flex items-center gap-8 text-slate-600">
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <Link to="/login" className="hover:text-black">
            Login
          </Link>
          <Link to="/register" className="btn-primary">
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}

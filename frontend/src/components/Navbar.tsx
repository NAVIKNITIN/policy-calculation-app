import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-3 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-lg font-semibold tracking-wide">
        PolicyApp
      </Link>

      {/* Menu */}
      <div className="flex items-center gap-6 text-sm">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="hover:text-teal-400">
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-md bg-teal-600 hover:bg-teal-500"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/calculate" className="hover:text-teal-400">
              Calculate
            </Link>

            {/* Add later */}
            {/* <Link to="/policies">Policies</Link> */}

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

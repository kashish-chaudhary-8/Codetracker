import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex gap-6">
      <Link to="/" className="hover:text-blue-500">
        Login
      </Link>

      <Link to="/signup" className="hover:text-blue-500">
        Signup
      </Link>

      <Link to="/dashboard" className="hover:text-blue-500">
        Dashboard
      </Link>
    </nav>
  );
}

export default Navbar;
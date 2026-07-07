import { Link } from "react-router-dom";
import { FaPizzaSlice, FaShoppingCart, FaUser } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <FaPizzaSlice className="text-red-500" />
          PizzaHub
        </Link>

        <div className="flex gap-8 font-semibold">

          <Link to="/">Home</Link>

          <Link to="/cart" className="flex items-center gap-2">
            <FaShoppingCart />
            Cart
          </Link>

          <Link to="/orders">
            Orders
          </Link>

          <Link to="/login" className="flex items-center gap-2">
            <FaUser />
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
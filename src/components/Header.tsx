import { ShoppingCart, Store } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const { totalItems } = useAppSelector((state) => state.cart);
  const location = useLocation();

  return (
    <header className="bg-white shadow-md sticky top-0 z-30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Store className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
            <h1 className="text-2xl font-bold text-gray-800">FakeStore</h1>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className={`font-medium transition-colors duration-200 ${
                location.pathname === '/'
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="relative group"
            >
              <ShoppingCart className={`w-6 h-6 transition-colors duration-200 ${
                location.pathname === '/cart'
                  ? 'text-blue-600'
                  : 'text-gray-600 group-hover:text-blue-600'
              }`} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
                
                <Link to="/" className="font-extrabold text-2xl text-indigo-600 hover:text-indigo-700 transition duration-300">
                    STORE
                </Link>

                <div className="hidden lg:flex flex-grow max-w-xl mx-10">
                    <input
                        type="search"
                        placeholder="Cari produk impian Anda..."
                        className="w-full border border-gray-300 rounded-l-md px-4 py-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800"
                    />
                    <button className="bg-indigo-600 text-white p-2 rounded-r-md hover:bg-indigo-700 transition duration-300">
                        <Search className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="flex items-center space-x-6">
                    
                    <Link to="/dashboard" className="hidden sm:block text-gray-600 hover:text-indigo-600 font-medium">
                        Dashboard
                    </Link>

                    <Link to="/cart" className="relative text-gray-600 hover:text-indigo-600 flex items-center transition duration-300">
                        <ShoppingCart className="w-6 h-6" />
                        <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                            3
                        </span>
                    </Link>
                    
                    <Link to="/checkout" className="text-gray-600 hover:text-indigo-600 hidden md:block">
                        <User className="w-6 h-6" />
                    </Link>

                    <button className="lg:hidden text-gray-600 hover:text-indigo-600">
                        Menu
                    </button>
                </div>
            </nav>
        </header>
    );
}
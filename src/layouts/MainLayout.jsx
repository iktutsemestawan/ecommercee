import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
    return (
        <div className="flex flex-col min-h-screen">
            
            {/* 1. Navbar (Lebar penuh secara default) */}
            <Navbar/>

            {/* 2. Search & Filter Bar */}
            {/* UBAH: Hapus max-w-screen-2xl mx-auto */}
            <header className="bg-white border-b border-gray-100 p-4 w-full"> 
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center max-w-screen-2xl mx-auto px-4 sm:px-6"> 
                    {/* CATATAN: Saya tambahkan wrapper internal di sini agar filter tetap rapi dan terpusat, 
                       tapi header bar nya sendiri lebar penuh */}
                    
                    {/* Input Pencarian (Mobile) */}
                    <input 
                        type="text" 
                        placeholder="Cari produk dengan cepat..." 
                        className="w-full lg:hidden px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                    />
                    
                    {/* Filter Kategori */}
                    <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
                        <label htmlFor="category-select" className="text-sm font-medium text-gray-700 whitespace-nowrap">Filter Kategori:</label>
                        <select 
                            id="category-select"
                            className="flex-shrink-0 appearance-none bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg leading-tight focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                        >
                            <option value="">Semua Kategori</option>
                            <option value="elektronik">Elektronik</option>
                            <option value="fashion">Fashion</option>
                            <option value="kecantikan">Kecantikan</option>
                        </select>
                    </div>

                </div>
            </header>

            {/* 3. Main Section (Konten Halaman) */}
            {/* UBAH: Hapus max-w-screen-2xl mx-auto */}
            <main className="flex-1 w-full p-4 sm:p-6">
                <Outlet/>
            </main>

            {/* 4. Footer */}
            <footer className="bg-gray-900 text-gray-400 text-center p-6 border-t border-indigo-600">
                <p className="text-sm">&copy; {new Date().getFullYear()} ECOMMERCE STORE. Hak cipta dilindungi.</p>
                <p className="text-xs mt-1">Dibuat dengan ❤️ dan semangat pengembangan.</p>
            </footer>
        </div>
    );
}
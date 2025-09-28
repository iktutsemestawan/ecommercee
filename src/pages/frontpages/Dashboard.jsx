import { Link } from "react-router-dom";
// 1. Import data produk yang sudah kita sepakati
import { products } from "../../data/products"; 

// Fungsi untuk format harga ke Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(number);
};

export default function Dashboard() {
    return (
        <div>
            <h1 className="text-3xl font-extrabold text-gray-800 mb-8 border-b pb-2">Koleksi Produk Terbaru Kami</h1>
            
            {/* 2. Grid Produk dengan Responsiveness yang ditingkatkan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                
                {/* Looping melalui data produk */}
                {products.map((product) => (
                    // Kartu Produk (Product Card)
                    <div 
                        key={product.id} 
                        className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-500 ease-in-out border border-gray-100"
                    >
                        {/* Area Gambar */}
                        <Link to={`/product/${product.id}`}>
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-48 object-cover object-center" 
                            />
                        </Link>

                        {/* Detail Produk */}
                        <div className="p-5">
                            <h2 className="font-bold text-xl text-gray-800 mb-1 truncate">
                                {product.name}
                            </h2>
                            <p className="text-gray-500 text-sm mb-3 h-10 overflow-hidden">
                                {product.description}
                            </p>
                            
                            {/* Harga */}
                            <p className="text-2xl font-extrabold text-indigo-600 mb-4">
                                {formatRupiah(product.price)}
                            </p>

                            {/* Tombol Aksi */}
                            <div className="flex justify-between items-center space-x-2">
                                {/* Link Detail Produk */}
                                <Link 
                                    to={`/product/${product.id}`} 
                                    className="flex-1 text-center py-2 text-sm font-semibold border border-indigo-500 text-indigo-600 rounded-lg hover:bg-indigo-50 transition duration-300"
                                >
                                    Lihat Detail
                                </Link>
                                
                                {/* Tombol Tambah ke Keranjang (Fungsi akan ditambahkan nanti) */}
                                <button 
                                    className="flex-1 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300"
                                    onClick={() => alert(`Menambahkan ${product.name} ke keranjang!`)} // Placeholder function
                                >
                                    + Keranjang
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
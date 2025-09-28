import { useParams } from "react-router-dom";
import { useState } from "react";
// Import data produk
import { products } from "../../data/products";

// Fungsi untuk format harga ke Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(number);
};

export default function ProductDetail() {
    // 1. Mengambil ID produk dari URL
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1); // State untuk mengontrol kuantitas

    // 2. Mencari data produk berdasarkan ID
    // ID dari URL adalah string, kita perlu membandingkannya dengan angka di data
    const product = products.find(p => p.id === parseInt(id));

    // 3. Menangani produk tidak ditemukan
    if (!product) {
        return (
            <div className="text-center py-20">
                <h1 className="text-3xl font-bold text-red-600">404 - Produk Tidak Ditemukan</h1>
                <p className="mt-4 text-gray-600">Produk dengan ID: {id} mungkin telah dihapus atau URL salah.</p>
            </div>
        );
    }
    
    // Total Harga untuk ditampilkan (kuantitas * harga)
    const totalPrice = product.price * quantity;

    return (
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 shadow-xl rounded-lg">
            
            {/* Tata Letak 2 Kolom (Gambar & Rincian) */}
            <div className="flex flex-col md:flex-row gap-8">
                
                {/* Kolom 1: Gambar Produk */}
                <div className="md:w-1/2 flex justify-center items-start">
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-auto object-cover rounded-lg shadow-md border border-gray-200 transition duration-500 ease-in-out hover:shadow-xl"
                    />
                </div>
                
                {/* Kolom 2: Rincian Produk */}
                <div className="md:w-1/2">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
                    <p className="text-sm text-indigo-600 font-semibold mb-6">{product.category || "Kategori Umum"}</p>
                    
                    <hr className="mb-6"/>

                    {/* Harga */}
                    <p className="text-xl text-gray-600 mb-2">Harga Satuan:</p>
                    <p className="text-4xl font-extrabold text-red-600 mb-6">
                        {formatRupiah(product.price)}
                    </p>
                    
                    {/* Deskripsi */}
                    <h2 className="text-xl font-bold text-gray-800 mb-3">Deskripsi Produk</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>

                    {/* Kontrol Kuantitas */}
                    <div className="flex items-center space-x-4 mb-6">
                        <label className="text-lg font-semibold text-gray-800">Jumlah:</label>
                        <div className="flex items-center border border-gray-300 rounded-lg">
                            <button 
                                onClick={() => setQuantity(prev => Math.max(1, prev - 1))} // Minimum 1
                                className="px-3 py-1 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-l-lg text-xl"
                            >
                                -
                            </button>
                            <input
                                type="number"
                                readOnly
                                value={quantity}
                                className="w-12 text-center border-x border-gray-300 focus:outline-none text-lg font-medium"
                            />
                            <button 
                                onClick={() => setQuantity(prev => prev + 1)}
                                className="px-3 py-1 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-r-lg text-xl"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Total & Tombol Aksi */}
                    <div className="mt-8 pt-4 border-t border-gray-200">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xl font-bold text-gray-800">Total Harga ({quantity} item):</span>
                            <span className="text-3xl font-extrabold text-indigo-600">{formatRupiah(totalPrice)}</span>
                        </div>
                        
                        <button
                            onClick={() => alert(`Anda memesan ${quantity}x ${product.name}. Fitur keranjang akan diimplementasikan!`)}
                            className="w-full py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.01]"
                        >
                            + Tambah ke Keranjang
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
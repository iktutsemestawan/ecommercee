import { Link } from "react-router-dom";
import { useState } from "react"; // Tambahkan hook useState
import { products } from "../../data/products"; 

// Data Awal Keranjang (Initial State)
const initialCartData = [
    { productId: 1, quantity: 2 }, // Mengacu pada ID produk di products.js
    { productId: 3, quantity: 1 },
    { productId: 2, quantity: 3 },
];

// Fungsi untuk format harga ke Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(number);
};

export default function Cart() {
    // 1. Definisikan state keranjang
    const [cartData, setCartData] = useState(initialCartData);

    // 2. Handler untuk mengubah kuantitas
    const handleQuantityChange = (productId, delta) => {
        setCartData(prevData => {
            return prevData.map(item => {
                if (item.productId === productId) {
                    const newQty = item.quantity + delta;
                    // Pastikan kuantitas minimum adalah 1
                    return { ...item, quantity: Math.max(1, newQty) }; 
                }
                return item;
            }).filter(item => item.quantity > 0); // Opsional: hapus jika kuantitas jadi 0
        });
    };

    // 3. Handler untuk menghapus item
    const handleRemoveItem = (productId) => {
        setCartData(prevData => prevData.filter(item => item.productId !== productId));
    };

    // 4. GABUNGKAN DATA: Map item state dengan detail lengkap dari products.js
    const cartItems = cartData
        .map(item => {
            const productDetail = products.find(p => p.id === item.productId);
            // Tambahkan pengecekan jika produk tidak ditemukan (misal sudah dihapus dari products.js)
            if (!productDetail) return null; 
            
            return {
                ...productDetail, 
                quantity: item.quantity,
                stock: productDetail.stock || 0, 
            };
        })
        .filter(item => item !== null); // Filter out item yang tidak ditemukan
    
    // Logika hitungan Subtotal
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = 25000;
    const totalPayment = subtotal + shippingCost;

    if (cartItems.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50 rounded-lg shadow-md max-w-lg mx-auto">
                <h1 className="text-3xl font-bold text-gray-700 mb-4">Keranjang Anda Kosong 🛒</h1>
                <Link to="/dashboard" className="mt-6 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300">
                    Mulai Belanja
                </Link>
            </div>
        );
    }

    return (
        <div className="py-6 px-4 lg:px-6 w-screen"> 
            <h1 className="text-3xl font-extrabold text-gray-800 mb-8 border-b pb-2">Keranjang Belanja Anda</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                            
                            <div className="flex items-center w-full sm:w-2/5">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                                <div>
                                    <Link to={`/product/${item.id}`} className="font-semibold text-lg text-gray-800 hover:text-indigo-600 transition duration-300">
                                        {item.name}
                                    </Link>
                                    <p className="text-sm text-gray-500">Stok Tersisa: {item.stock}</p>
                                </div>
                            </div>

                            {/* Kontrol Kuantitas: Integrasi Handler */}
                            <div className="flex items-center space-x-2 w-full sm:w-1/5 justify-center mt-3 sm:mt-0">
                                <button 
                                    onClick={() => handleQuantityChange(item.id, -1)} // Kurangi 1
                                    className="p-1 border rounded-md hover:bg-gray-100 text-lg disabled:opacity-50"
                                    disabled={item.quantity <= 1} // Disable jika kuantitas 1
                                >
                                    -
                                </button>
                                <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                                <button 
                                    onClick={() => handleQuantityChange(item.id, 1)} // Tambah 1
                                    className="p-1 border rounded-md hover:bg-gray-100 text-lg"
                                >
                                    +
                                </button>
                            </div>

                            <div className="text-center w-full sm:w-1/5 mt-3 sm:mt-0">
                                <p className="text-gray-600 text-sm hidden sm:block">Harga Satuan</p>
                                <p className="font-medium">{formatRupiah(item.price)}</p>
                            </div>

                            <div className="text-right w-full sm:w-1/5 mt-3 sm:mt-0">
                                <p className="text-gray-600 text-sm hidden sm:block">Subtotal</p>
                                <p className="font-bold text-lg text-indigo-600">{formatRupiah(item.price * item.quantity)}</p>
                                
                                {/* Tombol Hapus: Integrasi Handler */}
                                <button 
                                    onClick={() => handleRemoveItem(item.id)}
                                    className="text-red-500 hover:text-red-700 text-sm mt-1 transition duration-300"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Kolom 2: Ringkasan Pesanan (Order Summary) */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-2xl sticky top-24 h-fit border border-indigo-100">
                    <h2 className="text-xl font-extrabold text-gray-800 mb-6 border-b pb-2">Ringkasan Pesanan</h2>
                    
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-gray-700">
                            <span>Subtotal ({cartItems.length} Produk)</span>
                            <span>{formatRupiah(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-gray-700">
                            <span>Biaya Pengiriman</span>
                            <span>{formatRupiah(shippingCost)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl pt-3 border-t border-gray-200">
                            <span>Total Pembayaran</span>
                            <span className="text-indigo-600">{formatRupiah(totalPayment)}</span>
                        </div>
                    </div>
                    
                    <Link 
                        to="/checkout" 
                        className="w-full block text-center py-3 bg-indigo-600 text-white text-lg font-bold rounded-lg hover:bg-indigo-700 transition duration-300"
                    >
                        Lanjutkan ke Checkout ({formatRupiah(totalPayment)})
                    </Link>
                </div>
            </div>
        </div>
    );
}
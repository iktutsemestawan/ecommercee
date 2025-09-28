// Data Dummy Keranjang (Ini akan diganti dengan State/Context)
const cartItems = [
    { id: 1, name: "Kemeja Flanel Vintage", price: 199000, quantity: 2, image: "..." },
    { id: 3, name: "Headphone Nirkabel Pro X", price: 1850000, quantity: 1, image: "..." },
];

// Fungsi untuk format harga ke Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(number);
};

export default function Checkout() {
    // 1. Hitungan Total (Diambil dari logika Cart.jsx)
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = 25000;
    const totalPayment = subtotal + shippingCost;

    return (
        <div className="py-6 px-4 lg:px-6 w-screen">
            <h1 className="text-3xl font-extrabold text-gray-800 mb-8">Lengkapi Pembayaran</h1>
            
            {/* Tata Letak 2 Kolom: Form (kiri) dan Ringkasan (kanan) */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                
                {/* Kolom Kiri (3/5): Informasi Pengiriman & Pembayaran */}
                <div className="lg:col-span-3 space-y-8">
                    
                    {/* A. Form Alamat Pengiriman */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">1. Alamat Pengiriman</h2>
                        
                        <div className="space-y-4">
                            {/* Nama Lengkap */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                                <input type="text" id="name" placeholder="Masukkan nama Anda" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"/>
                            </div>
                            
                            {/* Alamat */}
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Alamat Lengkap</label>
                                <textarea id="address" rows="3" placeholder="Jalan, nomor rumah, RT/RW" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"></textarea>
                            </div>

                            {/* Kota & Kode Pos */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">Kota</label>
                                    <input type="text" id="city" placeholder="Misalnya: Jakarta" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"/>
                                </div>
                                <div>
                                    <label htmlFor="zip" className="block text-sm font-medium text-gray-700">Kode Pos</label>
                                    <input type="text" id="zip" placeholder="Misalnya: 12345" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* B. Metode Pembayaran */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">2. Metode Pembayaran</h2>
                        <div className="space-y-3">
                            {/* Opsi Pembayaran */}
                            <label className="flex items-center p-3 border border-indigo-200 rounded-lg cursor-pointer bg-indigo-50 hover:bg-indigo-100 transition">
                                <input type="radio" name="payment" value="bank_transfer" className="h-5 w-5 text-indigo-600 focus:ring-indigo-500"/>
                                <span className="ml-3 font-medium text-gray-700">Transfer Bank (BCA/Mandiri)</span>
                            </label>
                            <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                <input type="radio" name="payment" value="e_wallet" className="h-5 w-5 text-indigo-600 focus:ring-indigo-500"/>
                                <span className="ml-3 font-medium text-gray-700">E-Wallet (Dana/Gopay/OVO)</span>
                            </label>
                            <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                                <input type="radio" name="payment" value="cod" className="h-5 w-5 text-indigo-600 focus:ring-indigo-500"/>
                                <span className="ml-3 font-medium text-gray-700">Cash On Delivery (COD)</span>
                            </label>
                        </div>
                    </div>
                </div>
                
                {/* Kolom Kanan (2/5): Ringkasan Pesanan */}
                <div className="lg:col-span-2">
                    <div className="bg-indigo-50 p-6 rounded-xl shadow-2xl sticky top-24 border-t-4 border-indigo-600">
                        <h2 className="text-2xl font-extrabold text-indigo-800 mb-6 border-b border-indigo-200 pb-3">Ringkasan Pesanan</h2>
                        
                        <div className="space-y-4 mb-6">
                            {/* Daftar Item Singkat */}
                            <div className="space-y-2 border-b border-indigo-100 pb-3">
                                {cartItems.map(item => (
                                    <div key={item.id} className="flex justify-between text-sm text-gray-600">
                                        <span className="truncate">{item.quantity}x {item.name}</span>
                                        <span>{formatRupiah(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Total Biaya */}
                            <div className="flex justify-between text-gray-700 pt-2">
                                <span>Subtotal Produk</span>
                                <span>{formatRupiah(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-gray-700">
                                <span>Biaya Pengiriman</span>
                                <span>{formatRupiah(shippingCost)}</span>
                            </div>
                            <div className="flex justify-between font-extrabold text-2xl pt-4 border-t border-indigo-200">
                                <span className="text-indigo-800">TOTAL AKHIR</span>
                                <span className="text-red-600">{formatRupiah(totalPayment)}</span>
                            </div>
                        </div>
                        
                        {/* Tombol Konfirmasi */}
                        <button
                            type="button"
                            className="w-full py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-[1.01] mt-4"
                            onClick={() => alert(`Konfirmasi pesanan dengan total ${formatRupiah(totalPayment)}!`)}
                        >
                            Konfirmasi Pesanan & Bayar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
// ...existing code...
document.addEventListener('DOMContentLoaded', () => {

   
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeReceiptBtn = document.getElementById('close-receipt-btn');

    
    const cartItemsList = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const totalPriceEl = document.getElementById('total-price');

    
    const receiptEl = document.getElementById('receipt');
    const receiptDateEl = document.getElementById('receipt-date');
    const receiptItemsEl = document.getElementById('receipt-items');
    const receiptSubtotalEl = document.getElementById('receipt-subtotal');
    const receiptDiscountEl = document.getElementById('receipt-discount');
    const receiptTotalEl = document.getElementById('receipt-total');

    
    let cart = []; 
    let subtotal = 0;
    let discount = 0;
    let total = 0;
    const DISKON_THRESHOLD = 100000; 
    const DISKON_RATE = 0.10; 


    function formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    }

  
    function updateCartDisplay() {
        
        cartItemsList.innerHTML = '';
        
        
        subtotal = 0;
        discount = 0;
        total = 0;

        
        cart.forEach(item => {
            
            const li = document.createElement('li');
            li.className = 'flex justify-between items-center';
            li.innerHTML = `
                <span>${item.name}</span>
                <span>${formatCurrency(item.price)}</span>
            `;
            cartItemsList.appendChild(li);

            
            subtotal += item.price;
        });

        // Logika Diskon: Cek apakah subtotal melebihi batas
        if (subtotal > DISKON_THRESHOLD) {
            discount = subtotal * DISKON_RATE;
        } else {
            discount = 0;
        }

        
        total = subtotal - discount;

        subtotalEl.textContent = formatCurrency(subtotal);
        discountEl.textContent = `- ${formatCurrency(discount)}`;
        totalPriceEl.textContent = formatCurrency(total);
    }

    /**
     * Handle klik pada tombol "Tambah ke Keranjang".
     */
    function handleAddToCart(event) {
        const button = event.target;
        // jika dataset.price mengandung titik ribuan, bersihkan non-digit
        const rawPrice = button.dataset.price || '0';
        const price = parseInt(rawPrice.replace(/\D/g, ''), 10); 
        const name = button.dataset.name || 'Produk'; 

        //  objek produk
        const product = {
            name: name,
            price: isNaN(price) ? 0 : price
        };

        // add produk ke array 'cart'
        cart.push(product);
        console.log('Keranjang:', cart); // Untuk debugging di konsol

        
        updateCartDisplay();
    }

    /**
     * Handle klik pada tombol "Checkout".
     */
    function handleCheckout() {
        if (cart.length === 0) {
            alert('Keranjang Anda masih kosong!');
            return;
        }

       
        receiptDateEl.textContent = new Date().toLocaleString('id-ID');

        // 2. Daftar Item
        receiptItemsEl.innerHTML = ''; 
        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - ${formatCurrency(item.price)}`;
            receiptItemsEl.appendChild(li);
        });

        
        receiptSubtotalEl.textContent = formatCurrency(subtotal);
        receiptDiscountEl.textContent = `- ${formatCurrency(discount)}`;
        receiptTotalEl.textContent = formatCurrency(total);

        // --- Tampilkan Struk ---
        receiptEl.classList.remove('hidden');
    }

    /**
     * Handle klik pada tombol "Tutup Struk"
     */
    function handleCloseReceipt() {
        // hide struk
        receiptEl.classList.add('hidden');

        // Reset all data new transaction
        cart = [];
        updateCartDisplay(); // Ini akan otomatis mereset subtotal, diskon, dan total ke 0
    }

    

    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });

    
    checkoutBtn.addEventListener('click', handleCheckout);

    
    closeReceiptBtn.addEventListener('click', handleCloseReceipt);
});
// ...existing code...
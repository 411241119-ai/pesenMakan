class CartService {
    constructor() {
        this.cart = [];
    }

    addItem(item) {
        this.cart.push(item);
        console.log(item + " berhasil ditambahkan");
    }

    removeItem(item) {
        this.cart = this.cart.filter(i => i !== item);
        console.log(item + " berhasil dihapus");
    }

    showCart() {
        console.log("Isi Keranjang:");
        console.log(this.cart);
    }
}

const cart = new CartService();

cart.addItem("Nasi Goreng");
cart.addItem("Es Teh");
cart.showCart();

cart.removeItem("Es Teh");
cart.showCart();
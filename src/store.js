import { makeObservable, observable, action, computed } from 'mobx';

class ProductStore {
    products = [];
    categories = [];
    selectedCategory = 'all';
    cart = [];
    loading = false;

    constructor() {
        makeObservable(this, {
            products: observable,
            categories: observable,
            selectedCategory: observable,
            cart: observable,
            loading: observable,
            setProducts: action,
            setCategories: action,
            setSelectedCategory: action,
            addToCart: action,
            totalItems: computed,
            totalValue: computed,
        });

        // restore cart from previous session if available
        try {
            const saved = localStorage.getItem('cart');
            if (saved) this.cart = JSON.parse(saved);
        } catch (e) {
            console.error('cart parse failed', e);
        }
    }

    setProducts(products) {
        this.products = products;
    }

    setCategories(categories) {
        this.categories = categories;
    }

    setSelectedCategory(category) {
        this.selectedCategory = category;
    }

    addToCart(product) {
        this.cart.push(product);
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    get totalItems() {
        return this.cart.length;
    }

    get totalValue() {
        return this.cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
    }
}

const store = new ProductStore();
export default store;

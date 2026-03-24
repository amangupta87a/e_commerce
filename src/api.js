// wrapping fetch to match got's interface since got doesn't work in browser
const got = {
    get: async (url) => {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`request failed: ${response.status}`);
        }
        const data = await response.json();
        return { body: data };
    }
};

const BASE_URL = 'https://fakestoreapi.com';

export const fetchProducts = async (category = 'all') => {
    const url = category === 'all'
        ? `${BASE_URL}/products`
        : `${BASE_URL}/products/category/${category}`;
    const { body } = await got.get(url);
    return body;
};

export const fetchCategories = async () => {
    const { body } = await got.get(`${BASE_URL}/products/categories`);
    return body;
};

export default got;

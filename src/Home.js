import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { theme, styles, withRouter } from './styles';
import store from './store';
import { fetchProducts, fetchCategories } from './api';

class Home extends Component {
    constructor(props) {
        super(props);
        this.state = {
            windowWidth: window.innerWidth,
        };
    }

    async componentDidMount() {
        window.addEventListener('resize', this.handleResize);
        try {
            const products = await fetchProducts();
            const categories = await fetchCategories();
            store.setProducts(products);
            store.setCategories(categories);
        } catch (error) {
            console.error('fetch failed', error);
        }
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.handleResize);
    }

    handleResize = () => {
        this.setState({ windowWidth: window.innerWidth });
    };

    // re-fetch products whenever category changes
    handleCategoryChange = async (e) => {
        const category = e.target.value;
        store.setSelectedCategory(category);
        try {
            const products = await fetchProducts(category);
            store.setProducts(products);
        } catch (error) {
            console.error('category fetch failed', error);
        }
    };

    render() {
        const isMobile = this.state.windowWidth < 768;

        return (
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: theme.colors.primary }}>Luxury Store</div>
                    <div style={{ marginTop: '10px', fontSize: '1rem', color: theme.colors.subtext }}>Premium Products for You</div>
                </div>

                <div style={{ maxWidth: theme.common.maxWidth, margin: '0 auto', padding: '0 20px', marginBottom: '20px' }}>
                    <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>Filter by Category:</div>
                    <select
                        value={store.selectedCategory}
                        onChange={this.handleCategoryChange}
                        style={{ padding: '8px', borderRadius: '4px', border: `1px solid ${theme.colors.subtext}`, width: isMobile ? '100%' : '200px' }}
                    >
                        <option value="all">All Categories</option>
                        {store.categories.map(cat => (
                            <option key={cat} value={cat}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ ...styles.grid, gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                    {store.products.map(product => (
                        <div
                            key={product.id}
                            style={styles.card}
                            onClick={() => this.props.router.navigate(`/product/${product.id}/details`)}
                        >
                            <div style={{ height: '200px', display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                                <img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                            </div>
                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '8px', height: '3em', overflow: 'hidden' }}>
                                {product.title}
                            </div>
                            <div style={{ color: theme.colors.secondary, fontWeight: 'bold', fontSize: '1.2rem' }}>
                                ₹{product.price}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default withRouter(observer(Home));

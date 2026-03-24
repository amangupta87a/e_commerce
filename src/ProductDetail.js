import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { theme, styles, withRouter } from './styles';
import store from './store';

class ProductDetail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            windowWidth: window.innerWidth,
        };
    }

    componentDidMount() {
        window.addEventListener('resize', this.handleResize);
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.handleResize);
    }

    handleResize = () => {
        this.setState({ windowWidth: window.innerWidth });
    };

    handleBack = () => {
        this.props.router.navigate('/');
    };

    handleAddToCart = (product) => {
        store.addToCart(product);
        alert(`${product.title} added to MyCart!`);
    };

    render() {
        const { id } = this.props.router.params;
        // no extra API call — product was already loaded on home page
        const product = store.products.find(p => p.id === parseInt(id));
        const isMobile = this.state.windowWidth < 768;

        if (!product) {
            return (
                <div style={styles.container}>
                    <div style={{ padding: theme.common.padding, textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
                            Product not found. Please go back to Home.
                        </div>
                        <div style={styles.button} onClick={this.handleBack}>Back to Home</div>
                    </div>
                </div>
            );
        }

        return (
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Product Details</div>
                </div>

                <div style={{
                    maxWidth: theme.common.maxWidth,
                    margin: '0 auto',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: '40px',
                    alignItems: 'center'
                }}>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                        <img
                            src={product.image}
                            alt={product.title}
                            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain', borderRadius: '8px' }}
                        />
                    </div>

                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '15px' }}>
                            {product.title}
                        </div>
                        <div style={{ fontSize: '1.2rem', color: theme.colors.subtext, marginBottom: '20px' }}>
                            {product.description}
                        </div>
                        <div style={{ fontSize: '1.8rem', color: theme.colors.secondary, fontWeight: 'bold', marginBottom: '30px' }}>
                            ₹{product.price}
                        </div>

                        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                            <div
                                style={{ ...styles.button, backgroundColor: theme.colors.success }}
                                onClick={() => this.handleAddToCart(product)}
                            >
                                Add to MyCart
                            </div>
                            <div
                                style={{ ...styles.button, backgroundColor: '#636E72' }}
                                onClick={this.handleBack}
                            >
                                Back to Home
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default withRouter(observer(ProductDetail));

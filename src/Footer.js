import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { styles } from './styles';
import store from './store';

class Footer extends Component {
    render() {
        const { totalItems, totalValue } = store;

        return (
            <div style={styles.footer}>
                <div>
                    <span style={{ fontWeight: 'bold', marginRight: '20px' }}>
                        Items in Cart: {totalItems}
                    </span>
                    <span style={{ fontWeight: 'bold' }}>
                        Total Value: ₹{totalValue}
                    </span>
                </div>
                <div style={{ fontStyle: 'italic', fontSize: '0.9rem', opacity: 0.8 }}>
                    Free Shipping on orders over ₹100!
                </div>
            </div>
        );
    }
}

export default observer(Footer);

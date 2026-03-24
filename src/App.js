import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ProductDetail from './ProductDetail';
import Footer from './Footer';
import { styles } from './styles';

// root component — sets up routing and keeps footer always visible
class App extends Component {
    render() {
        return (
            <Router>
                <div style={styles.container}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/product/:id/details" element={<ProductDetail />} />
                    </Routes>
                    <Footer />
                </div>
            </Router>
        );
    }
}

export default App;

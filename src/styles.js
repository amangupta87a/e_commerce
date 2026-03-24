import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

export const theme = {
    colors: {
        primary: '#2D3436',
        secondary: '#0984E3',
        background: '#F9F9F9',
        card: '#FFFFFF',
        text: '#2D3436',
        subtext: '#636E72',
        accent: '#D63031',
        success: '#00B894',
        shadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    common: {
        borderRadius: '8px',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
    }
};

export const styles = {
    container: {
        fontFamily: "'Outfit', 'Inter', sans-serif",
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        minHeight: '100vh',
        paddingBottom: '100px', // space for fixed footer
    },
    header: {
        backgroundColor: theme.colors.card,
        padding: '20px',
        boxShadow: theme.colors.shadow,
        textAlign: 'center',
        marginBottom: '30px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        maxWidth: theme.common.maxWidth,
        margin: theme.common.margin,
        padding: theme.common.padding,
    },
    card: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.common.borderRadius,
        padding: '15px',
        boxShadow: theme.colors.shadow,
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
    },
    footer: {
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.primary,
        color: '#FFFFFF',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1000,
    },
    button: {
        backgroundColor: theme.colors.secondary,
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: '600',
    }
};

// RRD v6 removed support for class components so we need this HOC
// to pass router props (navigate, params etc.) down to class components
export function withRouter(Component) {
    function ComponentWithRouterProp(props) {
        let location = useLocation();
        let navigate = useNavigate();
        let params = useParams();
        return (
            <Component
                {...props}
                router={{ location, navigate, params }}
            />
        );
    }
    return ComponentWithRouterProp;
}

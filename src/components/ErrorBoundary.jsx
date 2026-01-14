// error handling page

import React from "react";


class ErrorBoundary extends React.Component {
    state = { hasError: false };


    static getDerivedStateFromError() {
        return { hasError: true };
    }


    render() {
        if (this.state.hasError) return <h2>Unable to load weather data.</h2>;
        return this.props.children;
    }
}


export default ErrorBoundary;
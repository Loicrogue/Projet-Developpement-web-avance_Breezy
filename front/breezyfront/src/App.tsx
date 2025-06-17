import { BrowserRouter } from 'react-router-dom';
import AnimatedRoutes from './AnimatedRoutes';
import React from 'react';
import { TokenProvider } from './providers/tokenProvider';

function App() {
    return (
        <BrowserRouter>
            <TokenProvider>
                <AnimatedRoutes />
            </TokenProvider>
        </BrowserRouter>
    );
}


export default App;

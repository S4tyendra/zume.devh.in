import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { handleGoogleCallback, setToken } from '../../lib/useApi';

const GoogleCallback = () => {
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const handleCallback = async () => {
            const code = searchParams.get('code');
            const state = searchParams.get('state');

            if (!code || !state) {
                // Send error message to parent window
                window.opener?.postMessage({
                    type: 'GOOGLE_AUTH_ERROR',
                    error: 'Missing code or state parameter'
                }, window.location.origin);
                window.close();
                return;
            }

            try {
                const result = await handleGoogleCallback(code, state);

                if (result.success && result.response.auth_token) {
                    // Store the token
                    setToken(result.response.auth_token);
                    
                    // Send success message to parent window with the token
                    window.opener?.postMessage({
                        type: 'GOOGLE_AUTH_SUCCESS',
                        auth_token: result.response.auth_token,
                        message: result.response.message
                    }, window.location.origin);
                } else {
                    // Send error message to parent window
                    window.opener?.postMessage({
                        type: 'GOOGLE_AUTH_ERROR',
                        error: result.response?.message || 'Authentication failed'
                    }, window.location.origin);
                }
            } catch (error) {
                console.error('Error during authentication:', error);
                // Send error message to parent window
                window.opener?.postMessage({
                    type: 'GOOGLE_AUTH_ERROR',
                    error: 'Network error during authentication'
                }, window.location.origin);
            }

            // Close the popup window
            window.close();
        };

        handleCallback();
    }, [searchParams]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
                <p className="text-gray-600">Processing authentication...</p>
            </div>
        </div>
    );
};

export default GoogleCallback;
import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { handleDriveCallback } from '../../lib/useApi';

const DriveCallback = () => {
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const handleCallback = async () => {
            const code = searchParams.get('code');
            const state = searchParams.get('state');
            alert(code)
            alert(state)

            if (!code || !state) {
                // Send error message to parent window
                window.opener?.postMessage({
                    type: 'DRIVE_AUTH_ERROR',
                    error: 'Missing code or state parameter'
                }, window.location.origin);
                window.close();
                return;
            }

            try {
                const result = await handleDriveCallback(code, state);

                alert(JSON.stringify(result))

                if (result.success) {
                    // Send success message to parent window
                    window.opener?.postMessage({
                        type: 'DRIVE_AUTH_SUCCESS',
                        message: result.response.message,
                        success: result.response.success
                    }, window.location.origin);
                } else {
                    // Send error message to parent window
                    window.opener?.postMessage({
                        type: 'DRIVE_AUTH_ERROR',
                        error: result.response?.message || 'Drive authentication failed'
                    }, window.location.origin);
                }
            } catch (error) {
                console.error('Error during drive authentication:', error);
                // Send error message to parent window
                window.opener?.postMessage({
                    type: 'DRIVE_AUTH_ERROR',
                    error: 'Network error during drive authentication'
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

export default DriveCallback;
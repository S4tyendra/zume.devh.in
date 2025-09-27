import React, { useState } from "react";
import { RippleButton } from '@/components/animate-ui/components/buttons/ripple';
import { MorphingText } from '@/components/animate-ui/primitives/texts/morphing';
import { Loader2 } from 'lucide-react';
import { getLoginUrl, setToken } from '@/lib/useApi';
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    
    const handleGoogleLogin = async () => {
        setLoading(true);
        const { response, success } = await getLoginUrl();
        if (success) {
            // Open popup window for authentication
            const popup = window.open(
                response.url, 
                'google-auth', 
                'width=500,height=600,scrollbars=yes,resizable=yes'
            );
            
            // Listen for messages from the popup
            const handleMessage = (event) => {
                if (event.origin !== window.location.origin) return;
                
                if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
                    const { auth_token } = event.data;
                    setToken(auth_token);
                    popup.close();
                    window.removeEventListener('message', handleMessage);
                    navigate('/');
                } else if (event.data.type === 'GOOGLE_AUTH_ERROR') {
                    popup.close();
                    window.removeEventListener('message', handleMessage);
                    setLoading(false);
                    alert('Authentication failed. Please try again.');
                }
            };
            
            window.addEventListener('message', handleMessage);
            
            // Check if popup was closed manually
            const checkClosed = setInterval(() => {
                if (popup.closed) {
                    clearInterval(checkClosed);
                    window.removeEventListener('message', handleMessage);
                    setLoading(false);
                }
            }, 1000);
        } else {
            setLoading(false);
            alert('Failed to get login URL. Please try again.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen ">
            <div className=" p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">
                    <MorphingText text={["Improve your rezume.", "Save your time", "Login to zume.", ]} className="text-2xl font-bold mb-6 text-center" />
                </h2>
                <RippleButton variant="default" disabled={loading} onClick={handleGoogleLogin} className="w-full mb-4 flex items-center justify-center space-x-2">
                    {loading && <Loader2 className="animate-spin" />}
                    {loading ? 'Redirecting...' : 'Login with Google'}
                </RippleButton>
            </div>
        </div>
    );
};

export default Login;
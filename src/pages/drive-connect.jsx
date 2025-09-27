import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Database, Shield, ArrowRight, Loader2 } from 'lucide-react';
import { getMe, getDriveUrl } from '../lib/useApi';
import { Button } from '../components/ui/button';

const DriveConnect = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [connecting, setConnecting] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        checkUserStatus();
    }, []);

    const checkUserStatus = async () => {
        try {
            const result = await getMe();
            if (result.success) {
                setUser(result.response);
                
                // If user already has drive access, redirect to dashboard
                if (result.response.drive_access_token) {
                    navigate('/dashboard');
                }
            } else {
                // If user is not authenticated, redirect to login
                navigate('/login');
            }
        } catch (error) {
            console.error('Error checking user status:', error);
            setError('Failed to check authentication status');
        } finally {
            setLoading(false);
        }
    };

    const handleDriveConnect = async () => {
        setConnecting(true);
        setError(null);

        try {
            const result = await getDriveUrl();
            
            if (result.success && result.response.url) {
                // Open popup for Google Drive authorization
                const popup = window.open(
                    result.response.url,
                    'google-drive-auth',
                    'width=500,height=600,scrollbars=yes,resizable=yes'
                );

                // Listen for messages from the popup
                const handleMessage = (event) => {
                    if (event.origin !== window.location.origin) return;

                    if (event.data.type === 'DRIVE_AUTH_SUCCESS') {
                        window.removeEventListener('message', handleMessage);
                        popup.close();
                        // Navigate to dashboard on successful drive connection
                        navigate('/dashboard');
                    } else if (event.data.type === 'DRIVE_AUTH_ERROR') {
                        window.removeEventListener('message', handleMessage);
                        popup.close();
                        setError(event.data.error || 'Drive authentication failed');
                        setConnecting(false);
                    }
                };

                window.addEventListener('message', handleMessage);

                // Check if popup was closed without completing auth
                const checkClosed = setInterval(() => {
                    if (popup.closed) {
                        clearInterval(checkClosed);
                        window.removeEventListener('message', handleMessage);
                        setConnecting(false);
                    }
                }, 1000);
            } else {
                setError(result.response?.message || 'Failed to get Drive authorization URL');
                setConnecting(false);
            }
        } catch (error) {
            console.error('Error initiating Drive connection:', error);
            setError('Network error occurred');
            setConnecting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
                    <p className="text-muted-foreground">Checking authentication status...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                {/* Step 1 Complete Card */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 mb-6 border">
                    <div className="flex items-center gap-3 mb-4">
                        <CheckCircle className="h-6 w-6 text-green-500" />
                        <h2 className="text-xl font-semibold">Step 1 Complete!</h2>
                    </div>
                    
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <div>
                                <p className="font-medium text-green-900 dark:text-green-100">
                                    Google Authentication Successful
                                </p>
                                <p className="text-sm text-green-700 dark:text-green-300">
                                    Welcome back, {user?.name || 'User'}!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Step 2 Card */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                    <div className="text-center mb-6">
                        <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Database className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-2xl font-bold mb-2">Connect Google Drive</h1>
                        <p className="text-muted-foreground">
                            Now we need to connect to your Google Drive to securely store your data.
                        </p>
                    </div>

                    {/* Data Privacy Notice */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
                        <div className="flex items-start gap-3">
                            <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                            <div className="text-sm">
                                <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                                    Your Data, Your Control
                                </p>
                                <p className="text-blue-700 dark:text-blue-300">
                                    Your data will be stored in your personal Google Drive. 
                                    You maintain full ownership and control over your information.
                                </p>
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-4">
                            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
                        </div>
                    )}

                    <Button 
                        onClick={handleDriveConnect}
                        disabled={connecting}
                        size="lg"
                        className="w-full"
                    >
                        {connecting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                Connecting to Drive...
                            </>
                        ) : (
                            <>
                                Connect Google Drive
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </>
                        )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center mt-4">
                        This will open a new window to authorize Drive access
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DriveConnect;
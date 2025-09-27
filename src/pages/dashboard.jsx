import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Database, User, Calendar } from 'lucide-react';
import { getMe } from '../lib/useApi';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        checkUserStatus();
    }, []);

    const checkUserStatus = async () => {
        try {
            const result = await getMe();
            if (result.success) {
                setUser(result.response);
                
                // If user doesn't have drive access, redirect to drive connect
                if (!result.response.drive_access_token) {
                    navigate('/drive-connect');
                }
            } else {
                // If user is not authenticated, redirect to login
                navigate('/login');
            }
        } catch (error) {
            console.error('Error checking user status:', error);
            navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 mb-6 border">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Welcome to Zume!</h1>
                            <p className="text-muted-foreground">
                                Hello {user?.name}, you're all set up and ready to go.
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img 
                                src={`https://proxy.satyendra.in/image?url=${encodeURIComponent(user?.picture)}` || "https://avatar.vercel.sh/default"} 
                                alt="Profile" 
                                className="w-12 h-12 rounded-full border-2 border-primary"
                            />
                        </div>
                    </div>
                </div>

                {/* Status Cards */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="h-6 w-6 text-green-500" />
                            <h3 className="text-lg font-semibold">Google Authentication</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Email:</span>
                                <span className="font-medium">{user?.email}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Account:</span>
                                <span className="font-medium text-green-600">Connected</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="h-6 w-6 text-green-500" />
                            <h3 className="text-lg font-semibold">Google Drive</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Storage:</span>
                                <span className="font-medium">Your Personal Drive</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Status:</span>
                                <span className="font-medium text-green-600">Connected</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                    <div className="text-center py-12">
                        <Database className="h-16 w-16 text-primary mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-2">You're All Set!</h2>
                        <p className="text-muted-foreground mb-6">
                            Your account is connected and your data will be securely stored in your Google Drive.
                        </p>
                        
                        <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                            <div className="text-center p-4">
                                <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                <h4 className="font-medium mb-1">Authenticated</h4>
                                <p className="text-sm text-muted-foreground">Google account verified</p>
                            </div>
                            <div className="text-center p-4">
                                <Database className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                <h4 className="font-medium mb-1">Drive Connected</h4>
                                <p className="text-sm text-muted-foreground">Data storage ready</p>
                            </div>
                            <div className="text-center p-4">
                                <User className="h-8 w-8 text-primary mx-auto mb-2" />
                                <h4 className="font-medium mb-1">Ready to Use</h4>
                                <p className="text-sm text-muted-foreground">Start using Zume</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
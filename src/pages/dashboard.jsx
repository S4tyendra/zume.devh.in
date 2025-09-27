import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Database, User, Calendar, FolderPlus, Download, Upload, Settings, AlertCircle, Loader2 } from 'lucide-react';
import { getMe, downloadAndSyncProfileData, saveProfileToCloud } from '../lib/useApi';
import { initDB, requestPersistentStorage, getStorageEstimate, saveProfileData, getProfileData } from '../lib/indexedDB';
import { Button } from '@/components/animate-ui/components/buttons/button';
import { Progress } from '@/components/animate-ui/components/radix/progress';
import { 
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/animate-ui/components/radix/alert-dialog';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [driveData, setDriveData] = useState(null);
    const [localData, setLocalData] = useState(null);
    const [storageInfo, setStorageInfo] = useState(null);
    const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, success, error
    const [syncError, setSyncError] = useState(null);
    const [setupProgress, setSetupProgress] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        initializeApp();
    }, []);

    const initializeApp = async () => {
        try {
            // Check user authentication
            const result = await getMe();
            if (result.success) {
                setUser(result.response);
                
                // If user doesn't have drive access, redirect to drive connect
                if (!result.response.drive_access_token) {
                    navigate('/drive-connect');
                    return;
                }

                // Initialize IndexedDB
                await initDB();
                
                // Get storage information and request persistence
                await setupStorage();

                // Sync profile data
                await syncProfileData();
                
                setSetupProgress(100);
            } else {
                // If user is not authenticated, redirect to login
                navigate('/login');
            }
        } catch (error) {
            console.error('Error initializing app:', error);
            setSyncError('Failed to initialize application');
            navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    const setupStorage = async () => {
        try {
            const storageResult = await requestPersistentStorage();
            const estimateResult = await getStorageEstimate();
            
            setStorageInfo({
                persistent: storageResult.success,
                estimate: estimateResult.success ? estimateResult : null
            });
            
            setSetupProgress(25);
        } catch (error) {
            console.error('Error setting up storage:', error);
        }
    };

    const syncProfileData = async () => {
        setSyncStatus('syncing');
        setSetupProgress(50);

        try {
            // Download and sync from Drive
            const driveResult = await downloadAndSyncProfileData();
            
            if (driveResult.success) {
                setDriveData(driveResult);
                
                // Save to local storage
                await saveProfileData(driveResult.data);
                
                // Get local data to verify
                const localResult = await getProfileData();
                if (localResult.success) {
                    setLocalData(localResult.data);
                }

                setSyncStatus('success');
                setSetupProgress(75);
            } else {
                throw new Error(driveResult.error);
            }
        } catch (error) {
            console.error('Error syncing profile data:', error);
            setSyncStatus('error');
            setSyncError(error.message);
        }
    };

    const handleSyncFromCloud = async () => {
        await syncProfileData();
    };

    const handleRequestStorage = async () => {
        try {
            const result = await requestPersistentStorage();
            if (result.success) {
                await setupStorage();
            }
        } catch (error) {
            console.error('Error requesting storage:', error);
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
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 mb-6 border">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Welcome to Zume!</h1>
                            <p className="text-muted-foreground">
                                Hello {user?.name}, manage your professional profile and resume data.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                {syncStatus === 'syncing' && <Loader2 className="h-4 w-4 animate-spin text-blue-500" />}
                                {syncStatus === 'success' && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                                {syncStatus === 'error' && <AlertCircle className="h-4 w-4 text-red-500" />}
                                <span className="text-sm text-muted-foreground">
                                    {syncStatus === 'syncing' && 'Syncing...'}
                                    {syncStatus === 'success' && 'Synced'}
                                    {syncStatus === 'error' && 'Sync Error'}
                                    {syncStatus === 'idle' && 'Ready'}
                                </span>
                            </div>
                            <img 
                                src={`https://proxy.satyendra.in/image?url=${encodeURIComponent(user?.picture)}` || "https://avatar.vercel.sh/default"} 
                                alt="Profile" 
                                className="w-12 h-12 rounded-full border-2 border-primary"
                            />
                        </div>
                    </div>
                    
                    {/* Setup Progress */}
                    {setupProgress < 100 && (
                        <div className="mt-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Setup Progress</span>
                                <span className="text-sm text-muted-foreground">{setupProgress}%</span>
                            </div>
                            <Progress value={setupProgress} className="w-full" />
                        </div>
                    )}
                </div>

                {/* Status Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {/* Google Authentication */}
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="h-6 w-6 text-green-500" />
                            <h3 className="text-lg font-semibold">Authentication</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Account:</span>
                                <span className="font-medium text-green-600">Connected</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Email:</span>
                                <span className="font-medium truncate max-w-32" title={user?.email}>{user?.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Google Drive */}
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="h-6 w-6 text-green-500" />
                            <h3 className="text-lg font-semibold">Google Drive</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">ZUME Folder:</span>
                                <span className="font-medium text-green-600">
                                    {driveData?.folder ? 'Ready' : 'Setting up...'}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Index File:</span>
                                <span className="font-medium text-green-600">
                                    {driveData?.file ? 'Created' : 'Creating...'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Local Storage */}
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            {storageInfo?.persistent ? (
                                <CheckCircle2 className="h-6 w-6 text-green-500" />
                            ) : (
                                <AlertCircle className="h-6 w-6 text-yellow-500" />
                            )}
                            <h3 className="text-lg font-semibold">Local Storage</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Persistent:</span>
                                <span className={`font-medium ${storageInfo?.persistent ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {storageInfo?.persistent ? 'Granted' : 'Not Granted'}
                                </span>
                            </div>
                            {storageInfo?.estimate && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Available:</span>
                                    <span className="font-medium">{storageInfo.estimate.availableFormatted}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Profile Data */}
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <div className="flex items-center gap-3 mb-4">
                            {localData ? (
                                <CheckCircle2 className="h-6 w-6 text-green-500" />
                            ) : (
                                <Database className="h-6 w-6 text-blue-500" />
                            )}
                            <h3 className="text-lg font-semibold">Profile Data</h3>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Status:</span>
                                <span className="font-medium text-green-600">
                                    {localData ? 'Synced' : 'Loading...'}
                                </span>
                            </div>
                            {localData && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Last Updated:</span>
                                    <span className="font-medium">
                                        {new Date(localData.app_metadata?.last_saved_timestamp * 1000).toLocaleDateString()}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                        <div className="flex flex-wrap gap-3">
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={handleSyncFromCloud}
                                disabled={syncStatus === 'syncing'}
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Sync from Cloud
                            </Button>
                            
                            {!storageInfo?.persistent && (
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="outline" size="sm">
                                            <Database className="h-4 w-4 mr-2" />
                                            Enable Storage
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Enable Persistent Storage</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Allow Zume to store your profile data locally for offline access and faster performance. 
                                                This ensures your data won't be lost when the browser clears temporary storage.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={handleRequestStorage}>
                                                Allow Storage
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                            
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => navigate('/profile')}
                            >
                                <Settings className="h-4 w-4 mr-2" />
                                Edit Profile
                            </Button>
                        </div>
                    </div>

                    {/* Storage Information */}
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <h3 className="text-lg font-semibold mb-4">Storage Information</h3>
                        {storageInfo?.estimate ? (
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Quota:</span>
                                    <span className="font-medium">{storageInfo.estimate.quotaFormatted}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Used:</span>
                                    <span className="font-medium">{storageInfo.estimate.usageFormatted}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Available:</span>
                                    <span className="font-medium">{storageInfo.estimate.availableFormatted}</span>
                                </div>
                                <Progress 
                                    value={(storageInfo.estimate.usage / storageInfo.estimate.quota) * 100} 
                                    className="w-full mt-2" 
                                />
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground">Storage information unavailable</p>
                        )}
                    </div>
                </div>

                {/* Error Display */}
                {syncError && (
                    <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-xl p-4 mb-6">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="h-4 w-4" />
                            <strong>Sync Error:</strong>
                        </div>
                        <p className="mt-1">{syncError}</p>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-3"
                            onClick={() => {
                                setSyncError(null);
                                syncProfileData();
                            }}
                        >
                            Retry
                        </Button>
                    </div>
                )}

                {/* Profile Data Preview */}
                {localData && (
                    <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 border">
                        <h3 className="text-lg font-semibold mb-4">Profile Data Preview</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-medium text-sm text-muted-foreground mb-2">Basic Information</h4>
                                <div className="space-y-1">
                                    <p><strong>Name:</strong> {localData.profile?.basics?.name || 'Not set'}</p>
                                    <p><strong>Label:</strong> {localData.profile?.basics?.label || 'Not set'}</p>
                                    <p><strong>Email:</strong> {localData.profile?.basics?.email || 'Not set'}</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-medium text-sm text-muted-foreground mb-2">Experience & Education</h4>
                                <div className="space-y-1">
                                    <p><strong>Work Experience:</strong> {localData.profile?.work_experience?.length || 0} entries</p>
                                    <p><strong>Education:</strong> {localData.profile?.education?.length || 0} entries</p>
                                    <p><strong>Projects:</strong> {localData.resume_projects?.length || 0} projects</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-medium text-sm text-muted-foreground mb-2">Skills & Integrations</h4>
                                <div className="space-y-1">
                                    <p><strong>Languages:</strong> {localData.profile?.skills?.languages?.length || 0}</p>
                                    <p><strong>Frameworks:</strong> {localData.profile?.skills?.frameworks_libraries?.length || 0}</p>
                                    <p><strong>GitHub:</strong> {localData.integrations?.github?.username || 'Not connected'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
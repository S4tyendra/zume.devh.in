import React, { Suspense, useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { useLocation, useNavigate } from 'react-router-dom';

import { getMe } from './lib/useApi'

import Index from './pages'
import Login from './pages/login';
import GoogleCallback from './pages/auth/google-callback';
import DriveCallback from './pages/auth/drive-callback';
import DriveConnect from './pages/drive-connect';
import Dashboard from './pages/dashboard';
import ProfileEditor from './pages/profile-editor';

const Example = React.lazy(() => import('./pages/example'))

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      // Skip auth check for certain paths
      const publicPaths = ['/example', '/login', '/auth/google-callback'];
      if (publicPaths.includes(location.pathname)) {
        setAuthChecked(true);
        return;
      }

      try {
        const result = await getMe();
        
        if (!result?.success) {
          // User is not authenticated
          navigate('/login');
        } else {
          const user = result.response;
          
          // User is authenticated, check drive connection status
          if (!user.drive_access_token) {
            // User needs to connect drive
            if (location.pathname !== '/drive-connect') {
              navigate('/drive-connect');
            }
          } else {
            // User is fully authenticated and has drive access
            if (location.pathname === '/' || location.pathname === '/login' || location.pathname === '/drive-connect') {
              navigate('/dashboard');
            }
          }
        }
      } catch (error) {
        console.error('Auth check error:', error);
        navigate('/login');
      } finally {
        setAuthChecked(true);
      }
    }

    checkAuth();
  }, [location.pathname, navigate])


  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<div className="text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route index element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth/google-callback" element={<GoogleCallback />} />
        <Route path="/auth/google-drive-callback" element={<DriveCallback />} />
        <Route path="/drive-connect" element={<DriveConnect />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileEditor />} />
        <Route path="/example" element={<Suspense fallback={<div className="text-muted-foreground">Loading…</div>}><Example /></Suspense>} />
      </Routes>
    </Suspense>
  )
}

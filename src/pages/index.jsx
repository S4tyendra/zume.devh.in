import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, Shield, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Header */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">Zume</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/example">
              <Button variant="outline" size="sm">Examples</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Secure Data Storage
            <span className="text-primary block">In Your Google Drive</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Connect your Google account and store your data securely in your own Google Drive. 
            You maintain full control and ownership of your information.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/login">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/example">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View Examples
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 bg-card rounded-xl shadow-sm border">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-muted-foreground">
              Your data is stored in your personal Google Drive. We never have access to your information.
            </p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-xl shadow-sm border">
            <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Quick Setup</h3>
            <p className="text-muted-foreground">
              Connect your Google account and Drive in just two simple steps. Ready to use in minutes.
            </p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-xl shadow-sm border">
            <Database className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Your Control</h3>
            <p className="text-muted-foreground">
              Full ownership and control over your data. Access, modify, or remove it anytime from your Drive.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

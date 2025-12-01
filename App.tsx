import React, { useState, useEffect } from 'react';
import { UserMode, Workspace } from './types';
import Dashboard from './components/Dashboard';
import { supabase, isMockEnvironment } from './lib/supabase';
import { Session } from '@supabase/supabase-js';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Tabs, TabsTrigger } from './components/ui/tabs';
import { Input } from './components/ui/input';

const App = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock Workspaces for MVP
  const mockWorkspaces: Workspace[] = [
    { id: 'ws-1', user_id: 'mock-user-1', name: 'Acme Corp', mode: UserMode.CORPORATE, created_at: new Date().toISOString() },
    { id: 'ws-2', user_id: 'mock-user-1', name: 'Personal Brand', mode: UserMode.INDIVIDUAL, created_at: new Date().toISOString() }
  ];

  useEffect(() => {
    // 1. Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) initializeWorkspaces();
      setLoading(false);
    });

    // 2. Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) initializeWorkspaces();
    });

    return () => subscription.unsubscribe();
  }, []);

  const initializeWorkspaces = () => {
    // In a real app, fetch from Supabase 'workspaces' table
    setActiveWorkspace(mockWorkspaces[0]);
  };

  const handleMockLogin = () => {
    const mockSession: any = {
       user: { id: 'mock-user-1', email: 'demo@osmm.ai' },
       access_token: 'mock-token'
    };
    setSession(mockSession);
    initializeWorkspaces();
  };

  const handleWorkspaceSwitch = (mode: UserMode) => {
    const ws = mockWorkspaces.find(w => w.mode === mode);
    if (ws) setActiveWorkspace(ws);
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-sm text-secondary animate-pulse">Initializing OSMM...</div>;
  }

  // --- Auth View ---
  if (!session) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-6 text-center">
           <div className="space-y-2">
             <h1 className="text-4xl font-bold tracking-tighter text-primary">OSMM</h1>
             <p className="text-secondary">Open Social Media Management</p>
           </div>
           
           {isMockEnvironment ? (
             <Card className="text-left bg-surface/20 border-border">
               <CardHeader className="pb-3">
                 <CardTitle className="text-base">Preview Environment</CardTitle>
                 <CardDescription>Supabase keys missing. Using mock authentication.</CardDescription>
               </CardHeader>
               <CardContent>
                 <Button onClick={handleMockLogin} className="w-full" size="lg">
                   Enter Demo Dashboard
                 </Button>
               </CardContent>
             </Card>
           ) : (
             <Button 
               onClick={() => supabase.auth.signInWithOAuth({ provider: 'google' })}
               className="w-full" 
               size="lg"
             >
               Sign in with Google
             </Button>
           )}
        </div>
      </div>
    );
  }

  // --- Main Application Layout ---
  return (
    <div className="min-h-screen bg-background text-primary font-sans selection:bg-accent/30 selection:text-white">
      
      <div className="flex h-screen flex-col md:flex-row overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-surface/20 flex flex-col justify-between p-4 md:p-6">
          <div className="space-y-6">
            <div className="flex items-center gap-2 px-2">
              <div className="w-6 h-6 bg-primary rounded-sm shadow-glow"></div>
              <h1 className="font-bold tracking-tight text-lg">OSMM</h1>
            </div>

            {/* Workspace Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-semibold text-secondary uppercase tracking-wider px-2">Workspace</label>
              <Tabs className="w-full grid grid-cols-2">
                <TabsTrigger 
                  active={activeWorkspace?.mode === UserMode.CORPORATE}
                  onClick={() => handleWorkspaceSwitch(UserMode.CORPORATE)}
                >
                  Corp
                </TabsTrigger>
                <TabsTrigger 
                  active={activeWorkspace?.mode === UserMode.INDIVIDUAL}
                  onClick={() => handleWorkspaceSwitch(UserMode.INDIVIDUAL)}
                >
                  Personal
                </TabsTrigger>
              </Tabs>
            </div>

            <nav className="space-y-1">
              <Button variant="secondary" className="w-full justify-start font-medium" size="sm">
                Dashboard
              </Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-secondary" size="sm">
                Posts & Scheduling
              </Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-secondary" size="sm">
                Inbox
              </Button>
              <Button variant="ghost" className="w-full justify-start font-normal text-secondary" size="sm">
                Settings
              </Button>
            </nav>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
                {session.user.email?.substring(0,2).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate w-32">{session.user.email}</p>
                <button 
                  onClick={() => setSession(null)} 
                  className="text-xs text-secondary hover:text-red-400 transition"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-10">
            {activeWorkspace && (
              <Dashboard mode={activeWorkspace.mode} />
            )}
          </div>
        </main>

      </div>
    </div>
  );
};

export default App;
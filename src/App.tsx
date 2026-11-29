import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react'
import Home from './pages/Home';
import Login from './pages/Login';
import Account from './pages/Account';
import Signup from './pages/Signup';
import PlaylistCreation from './pages/PlaylistCreation';
import Logout from "./pages/Logout";
import Sidebar from './components/Sidebar';
import { getCurrentUser } from "./lib/accounts";
import { supabase } from './lib/supabase';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // Check whether a user is already logged in
    async function checkUser() {
      const user = await getCurrentUser();
      setLoggedIn(!!user);
    }

    checkUser();

    // Listen for login and logout changes
    const { data: authListener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setLoggedIn(!!session?.user);
      });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  return (
    <BrowserRouter>
      {/* Sidebar + main panel. On desktop the page itself never scrolls;
          only the main panel does, like a desktop music app. */}
      <div className="flex min-h-svh flex-col gap-2 p-2 md:h-svh md:flex-row">
        <Sidebar loggedIn={loggedIn} />

        <main className="flex-1 overflow-hidden rounded-lg bg-surface md:overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/playlist" element={<PlaylistCreation />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/account" element={<Account />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

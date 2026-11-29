
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useEffect, useState } from 'react'
import Home from './pages/Home';
import Login from './pages/Login';
import Account from './pages/Account';
import Signup from './pages/Signup';
import PlaylistCreation from './pages/PlaylistCreation';
import Logout from "./pages/Logout";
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
      <div>
        <nav>
          <Link to="/">Home</Link>
          {' | '}
          <Link to="/playlist">Create</Link>
          {' | '}

          {!loggedIn ? (
            <Link to="/login">Login</Link>
          ) : (
            <Link to="/logout">Logout</Link>
          )}

          {' | '}
          <Link to="/account">Account</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playlist" element={<PlaylistCreation />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<Account />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

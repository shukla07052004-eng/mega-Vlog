import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import authService from './appwrite/auth'
import { login, logout } from './store/authSlice'
import { Header, Footer } from './component/index.js'

function App() {
  const [loading, setLoading] = useState(true) // loading state for conditional redering of the app
  const dispatch = useDispatch()

  useEffect(() => {
    const checkUser = async () => {
      const userData = await authService.getCurrentUser();

      if (userData) {
        dispatch(login(userData));
      } else {
        dispatch(logout());
      }

      setLoading(false);
    };

    checkUser();
  }, [dispatch]);

  return !loading ? (
    <div className="min-h-screen flex flex-col justify-between bg-grey-400">
      <div className="w-full block">
        <Header />
        <main>
          {/* <Outlet/> */}
        </main>
        <Footer />
      </div>
    </div>
  ) : (null)
}

export default App

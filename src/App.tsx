import React, { useEffect, useState } from 'react'
import About from './Components/Pages/About'
import Home from './Components/Pages/Home'
import Login from './Components/Pages/Login'

// ✅ Define a TypeScript interface for the user profile data
interface UserProfile {
  name: {
    first: string
    last: string
  }
  email: string
  picture: {
    large: string
  }
}

// ✅ Main App Component
const App: React.FC = () => {
  // 💾 State to hold the fetched user profile
  const [profile, setProfile] = useState<UserProfile | null>(null)

  // ⚙️ useEffect runs once when the component mounts
  useEffect(() => {
    // 🔥 Fetch data from RandomUser API
    fetch('https://randomuser.me/api/')
      .then((res) => res.json())
      .then((data) => {
        console.log('Fetched data:', data.results[0]) // Log raw data for debugging
        setProfile(data.results[0]) // Save the first result into state
      })
      .catch((err) => console.error('Error fetching profile:', err))
  }, [])

  // ✅ UI Rendering
  return (
    <React.StrictMode>
      {/* ====== NAVBAR SECTION ====== */}
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Title */}
            <div className="flex items-center space-x-3">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Profile Generator App
              </h1>
              <span className="hidden sm:inline text-sm text-blue-100">
                Create and manage profiles
              </span>
            </div>

            {/* Navbar Links */}
            <div className="flex items-center space-x-2">
              <div className="px-3 py-1 rounded hover:bg-white/10 transition">
                <Home />
              </div>
              <div className="px-3 py-1 rounded hover:bg-white/10 transition">
                <About />
              </div>
              <div className="px-3 py-1 rounded bg-white/10 hover:bg-white/20 transition">
                <Login />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ====== HERO SECTION ====== */}
      <div className="bg-blue-700 min-h-screen flex flex-col items-center justify-center text-white">
        <h2 className="text-3xl font-semibold mb-4 text-center">
          Welcome to the Profile Generator App
        </h2>
        <p className="text-lg text-blue-100">
          Create and manage your profiles with ease.
        </p>

        {/* ====== GENERATED PROFILE SECTION ====== */}
        <div className="bg-white text-blue-900 mt-10 p-6 rounded-2xl shadow-md flex flex-col items-center space-y-4">
          {/* 🧠 Display profile if fetched, else show loading */}
          {profile ? (
            <>
              <img
                src={profile.picture.large}
                alt="User"
                className="w-32 h-32 rounded-full border-4 border-blue-600 shadow-lg"
              />
              <h3 className="text-xl font-bold">
                {profile.name.first} {profile.name.last}
              </h3>
              <p className="text-sm text-gray-700">{profile.email}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Generate New Profile
              </button>
            </>
          ) : (
            <p className="text-gray-600 animate-pulse">
              Fetching random profile...
            </p>
          )}
        </div>
      </div>

      {/* ====== FOOTER SECTION ====== */}
      <footer className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-6 mt-auto shadow-inner">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} <span className="font-semibold">Sheddy De Coder</span>. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <a
              href="https://www.linkedin.com/in/nliam-shedrack-856980309"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-100 hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="https://www.sheddismedia.blogspot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-100 hover:text-white transition"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-blue-100 hover:text-white transition"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </React.StrictMode>
  )
}

export default App

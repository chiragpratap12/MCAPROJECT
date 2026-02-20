import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './component/LogIn'

function App() {
  const [count, setCount] = useState(0)
  const [user, setUser] = useState(null)

  return (
    <>
       {user ? (
        <h1>Welcome, {user.name}</h1>  // logged in
      ) : (
        <Login setUser={setUser} />    // ✅ setUser pass karo yahan
      )}
           
    </>
  )
}

export default App

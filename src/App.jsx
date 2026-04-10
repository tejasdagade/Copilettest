import { useState } from 'react'
import './App.css'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [mobile, setMobile] = useState('')
  const [message, setMessage] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username === 'test' && password === '123' && mobile.length === 10 && /^\d+$/.test(mobile)) {
      setLoggedIn(true)
    } else {
      setMessage('Invalid credentials or mobile number must be 10 digits')
    }
  }

  if (loggedIn) {
    return (
      <div className="success-container">
        <h1>Successfully Logged In</h1>
        <p>Mobile Number: {mobile}</p>
        <nav className="menu">
          <ul>
            <li><a href="#dashboard">Dashboard</a></li>
            <li><a href="#orders">Orders</a></li>
            <li><a href="#inventory">Inventory</a></li>
            <li><a href="#reports">Reports</a></li>
          </ul>
        </nav>
        <button onClick={() => {
          setLoggedIn(false);
          setUsername('');
          setPassword('');
          setMobile('');
          setMessage('');
        }}>Logout</button>
      </div>
    )
  }

  return (
    <div className="login-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Mobile Number:</label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  )
}

export default App
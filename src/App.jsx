import { useState } from 'react'
import './App.css'

function App() {
  // 1. UI State
  const [isOpen, setIsOpen] = useState(false);            
  const [isRegisterOpen, setRegisterOpen] = useState(false); 

  // 2. Form Data State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");

  // 3. Status State
  const [status, setStatus] = useState(false); 

  // --- HANDLERS ---
  const openLogin = () => {
    setIsOpen(true);
    setRegisterOpen(false);
  };

  const openRegister = () => {
    setRegisterOpen(true);
    setIsOpen(false);
  };

  const handleInputChange = (e) => {
    setUsername(e.target.value);
  };

  const handleSubmit = () => {
    if(password !== confirmPassword) {
      alert("Passwords do not match!");
    } else {
      alert(`Submitted!\nName: ${username}\nEmail: ${email}`);
      // Optional: Close modal on success
      setRegisterOpen(false); 
    }
  };

  const handleReset = () => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setEmail("");
  };

  return (
    <>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={openLogin}>Login</button>
        &nbsp;
        <button onClick={openRegister}>Register</button>
      </div>
      
      {/* --- LOGIN CARD --- */}
      {isOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" />
            <input type="password" placeholder="Password" />
            
            <div className="actions">
              <button onClick={() => setIsOpen(false)} style={{backgroundColor: '#444'}}>Cancel</button>
              <button>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* --- REGISTRATION CARD (Now identical structure to Login) --- */}
      {isRegisterOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={handleInputChange}
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            <input
              type="password"
              placeholder="Re-type password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <div className="actions" style={{ marginTop: '20px', gap: '10px' }}>
              {/* Reset Button */}
              <button onClick={handleReset} style={{backgroundColor: '#444'}}>
                Reset
              </button>
              
              {/* Submit Button */}
              <button disabled={status} onClick={handleSubmit}>
                Submit
              </button>
            </div>
             
             {/* Close Text/Link at bottom */}
             <p style={{textAlign: 'center', marginTop: '15px', fontSize: '0.9rem', color: '#888', cursor: 'pointer'}} 
                onClick={() => setRegisterOpen(false)}>
                Close Window
             </p>

            {/* Debugging Text (Optional - can be removed) */}
            {username && <p style={{fontSize: '0.8rem', color: '#666', marginTop: '10px'}}>Typing: {username}</p>}
          </div>
        </div>
      )}
    </>
  )
}

export default App
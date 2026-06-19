import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
           setError('');
             try {
                   await signInWithEmailAndPassword(auth, email, password);
                    navigate('/dashboard/user');
                 } 
            catch (err: any) {
                 setError(err.message);
                              }
        };

                                                    return (
     <div style={{ padding: '2rem' }}>
     <h2>Login</h2>
     <form onSubmit={handleLogin}>
    <input type="email"                           placeholder="Email"
     value={email}
     onChange={(e) => setEmail(e.target.value)}
                                                    /> 
        <br /><br />
    
    <input
      type="password"
      placeholder="Password"
      value={password}                                  onChange={(e) => setPassword(e.target.value)}                                   
   />
      <br /><br />
     <button type="submit">Log In</button>
    </form>
      {error && <p style={{ color: 'red' }}> {error}</p>}                                               </div>
                                                                                                                                                                                                          );
                                                                                                                                                                                                              }

                                                                                                                                                                                                         export default Login;
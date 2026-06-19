import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<div>Welcome Page Coming Soon <a href="/login">Go to Login</a></div>} />
          <Route path="/login" element={<Login />} />               
         <Route path="/dashboard/super-admin" element={<div>Super Admin</div>} />
         <Route path="/dashboard/admin" element={<div>Admin</div>} />
         <Route path="/dashboard/sub-admin" element={<div>Sub Admin</div>} />
         <Route path="/dashboard/user" element={<div>User</div>} />                                     </Routes>
      </BrowserRouter>
    );
  }
  export default App;
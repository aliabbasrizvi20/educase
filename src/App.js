import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home"
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import Account from "./components/Account/Account";
export default function App() {
  // const navigate=useNavigate();
  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
          <Route path="/account" element={<Account/>}/>
        
  </Routes>
  </BrowserRouter>

    </>
  );
}

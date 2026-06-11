import '../Home/HomePage.css'
import {Link} from "react-router-dom";
  export default function Home(){
  return(
    <div className="parent-container">
        <div className="content-container">
          <div className="main-heading-container">
            <h2>Welcome to PopX</h2>
          </div>
          <div className="main-container-paragrah">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          </div>
          <div className="priority-buttons">
            <div className="register-btn">
             <Link to="/register"> <button>Create Account</button></Link>
            </div>
            <div className="login-btn">
            <Link to="/login">   <button>Already Registered? Login</button></Link>
            </div>
          </div>
        </div>
      </div>
  );
  }

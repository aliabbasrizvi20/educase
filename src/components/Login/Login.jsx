import "../Login/LoginPage.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/account");
  };

  return (
    <div className="login-page">
      <div className="login-wrapper">
        <div className="login-headline">
          <h2>Signin to your PopX account</h2>
        </div>

        <div className="login-paragraph">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input id="email" type="text" placeholder=" " />
            <label htmlFor="email">Email Address</label>
          </div>

          <div className="input-group">
            <input id="password" type="password" placeholder=" " />
            <label htmlFor="password">Password</label>
          </div>

          <div className="submit-btn">
            <button type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
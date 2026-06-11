import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./RegisterPage.css";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, phone, email, password } = form;
    // if (!fullName || !phone || !email || !password) {
    //   alert("Please fill all asterisk fields!");
    //   return;
    // }
    navigate("/account");
  };

  return (
    <div className="registration-page">
      <div className="registration-wrapper">
        <div className="registration-headline">
          <h2>Create your PopX account</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input id="fullName" name="fullName" type="text" placeholder=" "  onChange={handleChange} />
            <label htmlFor="fullName">Full Name <span className="asterisk">*</span></label>
          </div>

          <div className="input-group">
            <input id="phone" name="phone" type="tel" placeholder=" "  onChange={handleChange} />
            <label htmlFor="phone">Phone Number <span className="asterisk">*</span></label>
          </div>

          <div className="input-group">
            <input id="email" name="email" type="email" placeholder=" "  onChange={handleChange} />
            <label htmlFor="email">Email Address <span className="asterisk">*</span></label>
          </div>

          <div className="input-group">
            <input id="password" name="password" type="password" placeholder=" "  onChange={handleChange} />
            <label htmlFor="password">Password <span className="asterisk">*</span></label>
          </div>

          <div className="input-group">
            <input id="company" name="company" type="text" placeholder=" " onChange={handleChange} />
            <label htmlFor="company">Company Name</label>
          </div>
   
          <p>Are you an Agency? <span className="asterisk">*</span></p>
           <div className="agency-type">
          <label>
            <input type="radio" name="agency" className="radio" value="yes" onChange={handleChange} /> Yes
          </label>
          <label>
            <input type="radio" name="agency" className="radio" value="no" onChange={handleChange} /> No
          </label>
</div>
          <div className="submit-btn-register">
            <button type="submit">Create Account</button>
          </div>
        </form>
      </div>
    </div>
  );
}

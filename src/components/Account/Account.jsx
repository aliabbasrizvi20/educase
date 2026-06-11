import '../Account/AccountPage.css'
import {Link} from "react-router-dom";
  import profile from "../../Assets/profile.jpg";
  import cam from "../../Assets/img1.png"
  export default function Account(){
  return(
    <div className="account-container">
        <div className="account-content">
          <div className="main-heading-container-register">
            <h2>Account Settings</h2>
          </div>
          <div className="profile-section">
          <div className="profile-container">
            <div className="profile-img">
                <img src={profile} alt=""  id="profile-img"/>
                 <img src={cam} alt="" className='cam-img' />
            </div>
            <div className="sticky-img">
               
            </div>
            <div className="about-profile">
                <div className="profile-name">
                    <h3>Marry Doe</h3>
                </div>
                <div className="profile-email">
                    <h4>Marry@Gmail.com</h4>
                </div>
            </div></div>
            <div className="profile-description">
                <p>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam</p>
            </div>
            <div className="border"></div>
          </div>
        </div>
       
      </div>
  );
  }

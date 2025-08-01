import "boxicons";
import "./footer.css";
import google from "./google-logo-24.png";
import fb from "./facebook-logo-24.png";
import twict from "./twitch-logo-24.png";
import ig from "./instagram-logo-24.png";
import apple from "./apple-logo-24.png";

export default function footer() {
  return (
    <>
      <div className="foooter">
        <div className="section1">
          <div className="logo">
            <h2>
              ZEV<span>CINE</span>
            </h2>
            <p>Experience movies like never before.</p>
            <div className="sosialMedia">
              <ul>
                <li>
                  <img src={google} alt="" />
                </li>
                <li>
                  <img src={fb} alt="" />
                </li>
                <li>
                  <img src={apple} alt="" />
                </li>
                <li>
                  <img src={ig} alt="" />
                </li>
                <li>
                  <img src={twict} alt="" />
                </li>
              </ul>
            </div>
          </div>
          <div className="middleSection">
            <div class="footerSection">
              <h3>Categories</h3>
              <ul>
                <li>Now Playing</li>
                <li>Coming Soon</li>
                <li>Top Rated</li>
                <li>Action</li>
                <li>Drama</li>
                <li>Animation</li>
              </ul>
            </div>
            <div class="footerSection">
              <h3>Information</h3>
              <ul>
                <li>Promotions</li>
                <li>Membership</li>
                <li>Gift Cards</li>
                <li>FAQs</li>
                <li>About Us</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div class="footerSection">
              <h3>My Account</h3>
              <ul>
                <li>My Bookings</li>
                <li>My Profile</li>
                <li>My Watchlist</li>
                <li>Settings</li>
              </ul>
            </div>
          </div>
          <div className="endSection">
            <div class="footerSection">
              <h3>Contact Us</h3>
              <p>
                Cnema Zevcine <br />
                Jl. Film Raya No. 88, Jakarta <br />
                Call us: (021) 456-7890 <br />
                Email: support@zevcine.id <br />
              </p>
            </div>
          </div>
        </div>
        <div className="credit">
          <div className=""></div>
        </div>
      </div>
    </>
  );
}

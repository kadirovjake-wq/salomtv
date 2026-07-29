import "./Footer.css";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { MdTv } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footercontainer">
        {/* About */}
        <div className="footersection">
          <h3>Biz haqimizda</h3>
          <ul>
            <li>Biz haqimizda</li>
            <li>Maxfiylik siyosati</li>
            <li>Foydalanuvchi shartnomasi</li>
            <li>Qo'llab-quvvatlash</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footersection">
          <h3>Bo'limlar</h3>
          <ul>
            <li>Filmlar</li>
            <li>Seriallar</li>
            <li>SalomTV dan eksklyuziv</li>
            <li>TV</li>
          </ul>
        </div>

        {/* Apps */}
        <div className="footersection footer__apps">
          <h3>Dasturlar</h3>

          <div className="app-card">
            <FaApple className="app-icon" />
            <div>
              <span>Mavjud</span>
              <h4>Apple Store</h4>
            </div>
          </div>

          <div className="app-card">
            <FaGooglePlay className="app-icon" />
            <div>
              <span>Yuklab olish</span>
              <h4>Google Play</h4>
            </div>
          </div>

          <div className="app-card">
            <MdTv className="app-icon" />
            <div>
              <span>Dastur uchun</span>
              <h4>SmartTV</h4>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

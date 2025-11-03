  'use client';
import styles from './Footer.module.css';

export default function Footer() {
  return (
  <footer className="footer-section">
    <div className="footer-wrapper">
      <div className="footer-top-content">
        <div className="footer-column-main">
          <a href="#" className="logo-container">
            <img src="./assets/logo1.png" alt="" />
          </a>
          <p className="company-description">Manage your ESOPs with Ease</p>
          <div className="contact-mails">
            <a href="mailto:info@truekyc.com" className="single-mail-item">
              <svg
                className="mail-icon-svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 7.53516V17.0002C22 17.7654 21.7077 18.5017 21.1827 19.0584C20.6578 19.6152 19.9399 19.9503 19.176 19.9952L19 20.0002H5C4.23479 20.0002 3.49849 19.7078 2.94174 19.1829C2.38499 18.6579 2.04989 17.9401 2.005 17.1762L2 17.0002V7.53516L11.445 13.8322L11.561 13.8982C11.6977 13.965 11.8478 13.9997 12 13.9997C12.1522 13.9997 12.3023 13.965 12.439 13.8982L12.555 13.8322L22 7.53516Z"
                  fill="white"
                  fillOpacity="0.7"
                />
                <path
                  d="M19 4C20.08 4 21.027 4.57 21.555 5.427L12 11.797L2.44501 5.427C2.6958 5.01982 3.0403 4.6785 3.44978 4.43149C3.85926 4.18448 4.32186 4.03894 4.79901 4.007L5.00001 4H19Z"
                  fill="white"
                  fillOpacity="0.7"
                />
              </svg>
              <span className="mail-content">info@truekyc.com</span>
            </a>
            <a href="mailto:info@truekyc.com" className="single-mail-item">
              <svg
                className="mail-icon-svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 7.53516V17.0002C22 17.7654 21.7077 18.5017 21.1827 19.0584C20.6578 19.6152 19.9399 19.9503 19.176 19.9952L19 20.0002H5C4.23479 20.0002 3.49849 19.7078 2.94174 19.1829C2.38499 18.6579 2.04989 17.9401 2.005 17.1762L2 17.0002V7.53516L11.445 13.8322L11.561 13.8982C11.6977 13.965 11.8478 13.9997 12 13.9997C12.1522 13.9997 12.3023 13.965 12.439 13.8982L12.555 13.8322L22 7.53516Z"
                  fill="white"
                  fillOpacity="0.7"
                />
                <path
                  d="M19 4C20.08 4 21.027 4.57 21.555 5.427L12 11.797L2.44501 5.427C2.6958 5.01982 3.0403 4.6785 3.44978 4.43149C3.85926 4.18448 4.32186 4.03894 4.79901 4.007L5.00001 4H19Z"
                  fill="white"
                  fillOpacity="0.7"
                />
              </svg>
              <span className="mail-content">info@truekyc.com</span>
            </a>
          </div>
        </div>
        <div className="footer-column-links col-2">
          <h4 className="link-heading">Quick Link</h4>
          <ul className="links-list">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">ESOP Services</a>
            </li>
            <li>
              <a href="#">ESOP Grey Cell</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
        <div className="footer-column-links col-3">
          <h4 className="link-heading">Quick Link</h4>
          <ul className="links-list">
            <li>
              <a href="#">Cap Table Management</a>
            </li>
            <li>
              <a href="#">Strategic Planning and Plan Management Services</a>
            </li>
            <li>
              <a href="#">Administration</a>
            </li>
            <li>
              <a href="#">ESOP Valuation</a>
            </li>
            <li>
              <a href="#">Legal Advisory</a>
            </li>
            <li>
              <a href="#">Statutory Compliances</a>
            </li>
            <li>
              <a href="#">ESOP Trust Formation</a>
            </li>
          </ul>
        </div>
        <div className="footer-column-links col-4">
          <h4 className="link-heading">Follow Us</h4>
          <div className="social-icons">
            <a href="#" className="icon-link" aria-label="Facebook">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z"
                  fill="white"
                  fillOpacity="0.7"
                />
              </svg>
            </a>
            <a href="#" className="icon-link" aria-label="Instagram">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                width={24}
                height={24}
              >
                <rect x={2} y={2} width={20} height={20} rx={5} ry={5} />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="icon-link" aria-label="Twitter">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <mask
                  id="mask0_253_5171"
                  style={{ maskType: "luminance" }}
                  maskUnits="userSpaceOnUse"
                  x={3}
                  y={3}
                  width={18}
                  height={18}
                >
                  <path
                    d="M3.30042 3.5H20.2984V20.498H3.30042V3.5Z"
                    fill="white"
                  />
                </mask>
                <g mask="url(#mask0_253_5171)">
                  <path
                    d="M16.6863 4.29688H19.2931L13.5988 10.8217L20.2984 19.7019H15.0533L10.9422 14.3172L6.2435 19.7019H3.6343L9.72444 12.7206L3.30042 4.29809H8.67907L12.3895 9.21901L16.6863 4.29688ZM15.7697 18.1381H17.2145L7.88987 5.77934H6.34063L15.7697 18.1381Z"
                    fill="white"
                    fillOpacity="0.7"
                  />
                </g>
              </svg>
            </a>
            <a href="#" className="icon-link" aria-label="LinkedIn">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.0002 2.99902C19.5307 2.99902 20.0394 3.20974 20.4145 3.58481C20.7895 3.95988 21.0002 4.46859 21.0002 4.99902V18.999C21.0002 19.5295 20.7895 20.0382 20.4145 20.4132C20.0394 20.7883 19.5307 20.999 19.0002 20.999H5.00024C4.46981 20.999 3.9611 20.7883 3.58603 20.4132C3.21096 20.0382 3.00024 19.5295 3.00024 18.999V4.99902C3.00024 4.46859 3.21096 3.95988 3.58603 3.58481C3.9611 3.20974 4.46981 2.99902 5.00024 2.99902H19.0002ZM18.5002 18.499V13.199C18.5002 12.3344 18.1568 11.5052 17.5454 10.8939C16.934 10.2825 16.1048 9.93902 15.2402 9.93902C14.3902 9.93902 13.4002 10.459 12.9202 11.239V10.129H10.1302V18.499H12.9202V13.569C12.9202 12.799 13.5402 12.169 14.3102 12.169C14.6815 12.169 15.0376 12.3165 15.3002 12.5791C15.5627 12.8416 15.7102 13.1977 15.7102 13.569V18.499H18.5002ZM6.88024 8.55902C7.32581 8.55902 7.75312 8.38202 8.06818 8.06696C8.38324 7.7519 8.56024 7.32459 8.56024 6.87902C8.56024 5.94902 7.81024 5.18902 6.88024 5.18902C6.43203 5.18902 6.00217 5.36708 5.68523 5.68401C5.3683 6.00095 5.19024 6.43081 5.19024 6.87902C5.19024 7.80902 5.95024 8.55902 6.88024 8.55902ZM8.27024 18.499V10.129H5.50024V18.499H8.27024Z"
                  fill="white"
                  fillOpacity="0.7"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom-bar">
        <div className="copyright-text">© 2025 Landio Template</div>
        <div className="bottom-links-right">
          <div className="link-item left-one">
            Made by <span>Framebase</span>
          </div>
          <div className="link-item right-one">landio@support.com</div>
        </div>
      </div>
    </div>
  </footer>
  )
};
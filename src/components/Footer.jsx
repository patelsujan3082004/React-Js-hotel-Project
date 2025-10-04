import React from 'react';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div>
          <h4>Discover</h4>
          <ul>
            <li>About</li>
            <li>Rooms</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>
        <div>
          <h4>Experiences</h4>
          <ul>
            <li>Spa & Wellness</li>
            <li>Dining</li>
            <li>City Tours</li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>+91 98xx-xxx-xxx</li>
            <li>hello@peacrest.test</li>
            <li>Mumbai, India</li>
          </ul>
        </div>
      </div>
      <div className="footer__bar">© 2025, All Rights Reserved</div>
    </footer>
  );
}

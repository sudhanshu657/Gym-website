import React from 'react'

const Footer = () => {
  return (
       <footer className="footer">
  <div className="footer-container">
    <div className="footer-section">
      <h4>Quick Links</h4>
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </div>

    <div className="footer-section">
      <h4>Contact</h4>
      <p>Email: Gymkro@gmail.com</p>
      <p>Phone: +91 568625222</p>
    </div>

    <div className="footer-section">
      <h4>Follow Us</h4>
      <a href="https://github.com/sudhanshu657">GitHub</a>
      <a href="https://www.linkedin.com/in/sudhanshu-singh-a96489258/">LinkedIn</a>
    </div>
  </div>

  <div className="footer-bottom">
    © 2025 GymKaro. All rights reserved.
  </div>
</footer>


  )
}

export default Footer

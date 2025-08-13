import React from 'react';
import { Button } from '@mui/material'; // Consistent import for Material-UI
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FiTwitter } from 'react-icons/fi';
import { CiLinkedin } from 'react-icons/ci';


function Footer() {


  return (
    <footer className="bg-dark text-light py-5"> { }
      <div className="container">
        <div className="row justify-content-between align-items-start"> { }

          { }
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0"> { }
            <h3 className="fw-bold mb-3">
              <span>RBuilder</span>
            </h3>
            <p className="text-secondary small"> { }
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. 
            </p>
          </div>

          { }
          

          { }
          <div className="col-lg-4 col-md-12">
            <h4 className="mb-3 text-uppercase">Stay Connected</h4>
            <form  className="mb-4">
              <div className="d-flex">
                <input
                  type="email"
                  className="form-control me-2"
                  placeholder="Enter your email..."
                  aria-label="Email for newsletter subscription"
                  required
                />
                <Button variant="contained" color="warning" disableElevation> { }
                  Subscribe
                </Button>
              </div>
            </form>

            <div className="d-flex gap-3 fs-4"> { }
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-light opacity-75-hover">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-light opacity-75-hover">
                <FaInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-light opacity-75-hover">
                <FiTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-light opacity-75-hover">
                <CiLinkedin />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-5 border-secondary" /> { }

        { }
        <div className="text-center text-secondary small">
          <p className="mb-0">&copy; RBuilder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>SM Sales</h3>
          <p>Timeless elegance for the modern woman. Discover curated collections that celebrate your unique style.</p>
          <div className="social-links">
            <div className="social-icon">f</div>
            <div className="social-icon">i</div>
            <div className="social-icon">p</div>
            <div className="social-icon">t</div>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Shop</h3>
          <a>New Arrivals</button>
          <a>Dresses</button>
          <a>Tops & Blouses</button>
          <a>Outerwear</button>
          <a>Sale</button>
        </div>
        
        <div className="footer-section">
          <h3>Customer Service</h3>
          <a>Contact Us</button>
          <a>Shipping & Returns</button>
          <a>Size Guide</button>
          <a>FAQs</button>
          <a>Track Order</button>
        </div>
        
        <div className="footer-section">
          <h3>Company</h3>
          <a>About Us</button>
          <a>Careers</button>
          <a>Sustainability</button>
          <a>Privacy Policy</button>
          <a>Terms & Conditions</button>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 SM Sales. All rights reserved. Crafted with elegance and passion.</p>
      </div>
    </footer>
  );
}

export default Footer;

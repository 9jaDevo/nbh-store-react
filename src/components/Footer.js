import React from 'react';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer-container wd-footer">
            <div className="container">
                <div className="footer-content">

                    {/* Footer Main Content */}
                    <div className="footer-main">
                        <div className="footer-row">

                            {/* About NBH Column */}
                            <div className="footer-column footer-about">
                                <div className="footer-logo">
                                    <h2>NBH</h2>
                                </div>
                                <div className="footer-text">
                                    <p>At NBH, we believe excess are the enemy of excellence. In every space, decades timeless beauty, crafted with simplicity, elegance, respect, and attention to detail.</p>
                                </div>
                            </div>

                            {/* Support Column */}
                            <div className="footer-column">
                                <h3 className="footer-title">SUPPORT</h3>
                                <ul className="footer-menu">
                                    <li><a href="/track-order">Track Order</a></li>
                                    <li><a href="/refund-policy">Refund Policy</a></li>
                                    <li><a href="/delivery-info">Delivery Info</a></li>
                                    <li><a href="/shipping-payment">Shipping & Payment</a></li>
                                    <li><a href="/installation-services">Installation Services</a></li>
                                    <li><a href="/store-locator">Store Locator</a></li>
                                    <li><a href="/live-chat">Live Chat</a></li>
                                </ul>
                            </div>

                            {/* Company Column */}
                            <div className="footer-column">
                                <h3 className="footer-title">COMPANY</h3>
                                <ul className="footer-menu">
                                    <li><a href="/about">About</a></li>
                                    <li><a href="/contact">Contact</a></li>
                                    <li><a href="/careers">Careers</a></li>
                                    <li><a href="/partners">Partners</a></li>
                                    <li><a href="/faq">FAQ</a></li>
                                    <li><a href="/corporate-orders">Corporate Orders</a></li>
                                </ul>
                            </div>

                            {/* Explore Column */}
                            <div className="footer-column">
                                <h3 className="footer-title">EXPLORE</h3>
                                <ul className="footer-menu">
                                    <li><a href="/terms">Terms</a></li>
                                    <li><a href="/privacy-policy">Privacy Policy</a></li>
                                    <li><a href="/payment-options">Payment Options</a></li>
                                    <li><a href="/inspiration-gallery">Inspiration Gallery</a></li>
                                    <li><a href="/knowledge-center">NBH Knowledge Center</a></li>
                                    <li><a href="/nbh-culture">NBH Culture</a></li>
                                    <li><a href="/reviews">Reviews</a></li>
                                </ul>
                            </div>

                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="footer-bottom">
                        <div className="footer-bottom-content">
                            <div className="footer-copyright">
                                <p>© 2025 NBH Store. All rights reserved.</p>
                            </div>
                            <div className="footer-payment-methods">
                                <img src="/storage/2025/10/payment-visa.png" alt="Visa" />
                                <img src="/storage/2025/10/payment-mastercard.png" alt="Mastercard" />
                                <img src="/storage/2025/10/payment-paypal.png" alt="PayPal" />
                                <img src="/storage/2025/10/payment-amex.png" alt="American Express" />
                                <img src="/storage/2025/10/payment-discover.png" alt="Discover" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}

export default Footer;

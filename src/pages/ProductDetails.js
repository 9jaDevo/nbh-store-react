import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ProductDetails.css';

function ProductDetails() {
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    // Sample product data - in a real app, this would come from an API
    const product = {
        id: id,
        name: 'Golden bend stainless concealed basin mixer',
        price: '80,000.00',
        image: '/storage/2025/08/brass-medium.jpg',
        category: 'Faucets & Mixers',
        description: `- Luxurious Golden Finish: Adds a touch of opulence to any bathroom decor
- Concealed Installation: Creates a clean and uncluttered look, maximizing space and ensuring a streamlined appearance
- Durable Construction: Made from high-quality materials like stainless steel or brass, ensuring long-lasting performance and resistance to corrosion
- Ergonomic Control: Single-handle design for smooth and precise water flow and temperature adjustment`,
        reviews: 0,
        rating: 0
    };

    const relatedProducts = [
        {
            id: 1,
            name: 'Antique Copper Kitchen Faucets',
            price: '92,800.00',
            image: '/storage/2025/08/brass-medium.jpg'
        },
        {
            id: 2,
            name: 'Kitchen mixer Estetic Duo',
            price: '40,000.00',
            oldPrice: '50,000.00',
            discount: '-20%',
            image: '/storage/2025/08/brass-medium.jpg'
        }
    ];

    const decreaseQuantity = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    return (
        <div className="product-details-page">
            <Header />

            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb-wrapper">
                    <nav className="woocommerce-breadcrumb wd-breadcrumbs">
                        <Link to="/">Home</Link>
                        <span className="wd-delimiter"></span>
                        <Link to="/category/faucets-mixers">Faucets & Mixers</Link>
                        <span className="wd-delimiter"></span>
                        <span>{product.name}</span>
                    </nav>
                    <div className="product-navigation">
                        <Link to="#" className="prev-product">
                            <i className="icon-left-arrow"></i>
                        </Link>
                        <Link to="/shop" className="back-to-shop">
                            <i className="icon-grid"></i>
                        </Link>
                        <Link to="#" className="next-product">
                            <i className="icon-right-arrow"></i>
                        </Link>
                    </div>
                </div>

                <div className="product-details-content">
                    <div className="product-row">
                        {/* Product Image */}
                        <div className="product-images-col">
                            <div className="product-image-wrapper">
                                <img src={product.image} alt={product.name} />
                                <button className="zoom-button">
                                    <i className="icon-zoom"></i>
                                </button>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="product-summary-col">
                            <h1 className="product-title">{product.name}</h1>

                            <div className="product-price-wrapper">
                                <p className="price">
                                    <span className="woocommerce-Price-amount amount">
                                        <bdi>
                                            <span className="woocommerce-Price-currencySymbol">₦</span>
                                            {product.price}
                                        </bdi>
                                    </span>
                                </p>
                            </div>

                            <div className="product-actions">
                                <div className="quantity-wrapper">
                                    <button className="qty-btn minus" onClick={decreaseQuantity}>-</button>
                                    <input
                                        type="number"
                                        className="qty-input"
                                        value={quantity}
                                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                        min="1"
                                    />
                                    <button className="qty-btn plus" onClick={increaseQuantity}>+</button>
                                </div>
                                <button className="add-to-cart-btn">ADD TO CART</button>
                                <button className="buy-now-btn">BUY NOW</button>
                            </div>

                            <a href="https://wa.me/" className="whatsapp-btn" target="_blank" rel="noopener noreferrer">
                                <i className="icon-whatsapp"></i> WhatsApp us
                            </a>

                            {/* Product Tabs */}
                            <div className="product-tabs-wrapper">
                                <div className="tab-navigation">
                                    <button
                                        className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                                        onClick={() => setActiveTab('description')}
                                    >
                                        Description
                                    </button>
                                </div>
                                <div className="tab-content">
                                    {activeTab === 'description' && (
                                        <div className="description-content">
                                            {product.description.split('\n').map((line, index) => (
                                                <p key={index}>{line}</p>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Share Options */}
                            <div className="product-share">
                                <span className="share-label">Share:</span>
                                <a href="#" className="share-icon facebook"><i className="icon-facebook"></i></a>
                                <a href="#" className="share-icon twitter"><i className="icon-twitter"></i></a>
                                <a href="#" className="share-icon pinterest"><i className="icon-pinterest"></i></a>
                                <a href="#" className="share-icon linkedin"><i className="icon-linkedin"></i></a>
                                <a href="#" className="share-icon whatsapp"><i className="icon-whatsapp"></i></a>
                                <a href="#" className="share-icon telegram"><i className="icon-telegram"></i></a>
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="reviews-section">
                        <div className="reviews-header">
                            <div className="rating-summary">
                                <div className="stars-empty">
                                    <span>☆☆☆☆☆</span>
                                </div>
                                <span className="review-count">{product.reviews} reviews</span>
                            </div>
                        </div>

                        <div className="rating-breakdown">
                            <div className="rating-row">
                                <span className="stars">★★★★★</span>
                                <div className="rating-bar"><div className="rating-fill" style={{ width: '0%' }}></div></div>
                                <span className="rating-count">0</span>
                            </div>
                            <div className="rating-row">
                                <span className="stars">★★★★☆</span>
                                <div className="rating-bar"><div className="rating-fill" style={{ width: '0%' }}></div></div>
                                <span className="rating-count">0</span>
                            </div>
                            <div className="rating-row">
                                <span className="stars">★★★☆☆</span>
                                <div className="rating-bar"><div className="rating-fill" style={{ width: '0%' }}></div></div>
                                <span className="rating-count">0</span>
                            </div>
                            <div className="rating-row">
                                <span className="stars">★★☆☆☆</span>
                                <div className="rating-bar"><div className="rating-fill" style={{ width: '0%' }}></div></div>
                                <span className="rating-count">0</span>
                            </div>
                            <div className="rating-row">
                                <span className="stars">★☆☆☆☆</span>
                                <div className="rating-bar"><div className="rating-fill" style={{ width: '0%' }}></div></div>
                                <span className="rating-count">0</span>
                            </div>
                        </div>

                        <div className="review-form-section">
                            <h3>Be the first to review "{product.name}"</h3>
                            <p>Your email address will not be published. Required fields are marked *</p>

                            <div className="rating-input">
                                <label>Your rating *</label>
                                <div className="star-rating-input">
                                    <span>☆</span><span>☆</span><span>☆</span><span>☆</span><span>☆</span>
                                </div>
                            </div>

                            <div className="review-form">
                                <label>Your review *</label>
                                <textarea rows="8" placeholder="Write your review here..."></textarea>
                                <button className="submit-review-btn">SUBMIT</button>
                            </div>
                        </div>

                        <div className="no-reviews">
                            <h3>Reviews</h3>
                            <p>There are no reviews yet.</p>
                        </div>
                    </div>

                    {/* Related Products */}
                    <div className="related-products-section">
                        <h2 className="section-title">Related products</h2>
                        <div className="related-products-grid">
                            {relatedProducts.map((relatedProduct) => (
                                <div key={relatedProduct.id} className="related-product-item">
                                    <div className="product-wrapper">
                                        {relatedProduct.discount && (
                                            <div className="product-label">
                                                <span className="onsale">{relatedProduct.discount}</span>
                                            </div>
                                        )}
                                        <div className="product-image">
                                            <Link to={`/product/${relatedProduct.id}`}>
                                                <img src={relatedProduct.image} alt={relatedProduct.name} />
                                            </Link>
                                        </div>
                                        <div className="product-info">
                                            <h3 className="product-title">
                                                <Link to={`/product/${relatedProduct.id}`}>{relatedProduct.name}</Link>
                                            </h3>
                                            <div className="product-price">
                                                {relatedProduct.oldPrice && (
                                                    <del>
                                                        <span className="amount">₦{relatedProduct.oldPrice}</span>
                                                    </del>
                                                )}
                                                <span className="price">₦{relatedProduct.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default ProductDetails;

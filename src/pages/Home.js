import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Home.css';

function Home() {
    useEffect(() => {
        // Initialize any JavaScript functionality after component mounts
        // This is equivalent to DOMContentLoaded

        // Load external scripts if needed
        const loadScripts = () => {
            // Add any page-specific script initialization here
        };

        loadScripts();

        return () => {
            // Cleanup function
        };
    }, []);

    return (
        <div className="home wp-singular page-template page-template-elementor_header_footer page page-id-29036 wp-theme-woodmart wp-child-theme-woodmart-child theme-woodmart woocommerce-no-js wrapper-full-width categories-accordion-on woodmart-ajax-shop-on sticky-toolbar-on elementor-default elementor-template-full-width elementor-kit-7 elementor-page elementor-page-29036">

            {/* Skip Links */}
            <div className="wd-skip-links">
                <a href="#menu-main-navigation" className="wd-skip-navigation btn">
                    Skip to navigation
                </a>
                <a href="#main-content" className="wd-skip-content btn">
                    Skip to main content
                </a>
            </div>

            {/* Page Wrapper */}
            <div className="wd-page-wrapper website-wrapper">

                {/* Header Component */}
                <Header />

                {/* Main Page Content */}
                <div className="wd-page-content main-page-wrapper">
                    <main id="main-content" className="wd-content-layout content-layout-wrapper container" role="main">

                        <div data-elementor-type="wp-page" data-elementor-id="29036" className="elementor elementor-29036" data-elementor-post-type="page">

                            {/* Hero Section with Video Background */}
                            <div className="wd-negative-gap elementor-element elementor-element-951c2b8 wd-section-stretch-content e-flex e-con-boxed e-con e-parent" data-id="951c2b8" data-element_type="container">
                                <div className="e-con-inner">
                                    <div className="elementor-background-video-container" aria-hidden="true">
                                        <video className="elementor-background-video-hosted" autoPlay muted playsInline loop>
                                            <source src="https://res.cloudinary.com/maocular-tech-expert/video/upload/Video_Generation_With_Specific_Constraints_tpd4d7.mp4" type="video/mp4" />
                                        </video>
                                    </div>

                                    <div className="elementor-element elementor-element-8ce50d3 elementor-widget elementor-widget-heading" data-id="8ce50d3" data-element_type="widget" data-widget_type="heading.default">
                                        <h1 className="elementor-heading-title elementor-size-default">Built To Last</h1>
                                    </div>

                                    <div className="elementor-element elementor-element-a8ae504 elementor-widget elementor-widget-button" data-id="a8ae504" data-element_type="widget" data-widget_type="button.default">
                                        <a className="elementor-button elementor-button-link elementor-size-sm" href="/shop">
                                            <span className="elementor-button-content-wrapper">
                                                <span className="elementor-button-text">VIEW ALL</span>
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Category Banners Section */}
                            <div className="elementor-element elementor-element-4d01b36 wd-section-stretch e-flex e-con-boxed e-con e-parent" data-id="4d01b36" data-element_type="container">
                                <div className="e-con-inner">

                                    {/* Doors Banner */}
                                    <div className="elementor-element elementor-element-f7c70f6 elementor-widget__width-inherit elementor-widget elementor-widget-wd_banner" data-id="f7c70f6" data-element_type="widget" data-widget_type="wd_banner.default">
                                        <div className="elementor-widget-container">
                                            <div className="promo-banner-wrapper">
                                                <div className="promo-banner banner-mask banner-hover-zoom color-scheme-light banner-btn-size-default banner-btn-style-default banner-increased-padding wd-with-link">
                                                    <div className="main-wrapp-img">
                                                        <div className="banner-image">
                                                            <img
                                                                decoding="async"
                                                                width="485"
                                                                height="580"
                                                                src="/storage/2025/10/1.jpg"
                                                                className="attachment-full size-full"
                                                                alt=""
                                                                srcSet="/storage/2025/10/1.jpg 485w, /storage/2025/10/1-150x179.jpg 150w, /storage/2025/10/1-251x300.jpg 251w"
                                                                sizes="(max-width: 485px) 100vw, 485px"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="wrapper-content-banner wd-fill wd-items-bottom wd-justify-left">
                                                        <div className="content-banner text-left">
                                                            <div className="banner-subtitle subtitle-style-default subtitle-color-default wd-fontsize-m" data-elementor-setting-key="subtitle">
                                                                Doors
                                                            </div>
                                                            <div className="banner-inner reset-last-child wd-fontsize-xs" data-elementor-setting-key="content">
                                                                <p><a href="/shop">Shop All</a></p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <a href="/product-category/doors" className="wd-promo-banner-link wd-fill" aria-label="Banner link"></a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tiles Banner */}
                                    <div className="elementor-element elementor-element-d6a52bb elementor-widget__width-inherit elementor-widget elementor-widget-wd_banner" data-id="d6a52bb" data-element_type="widget" data-widget_type="wd_banner.default">
                                        <div className="elementor-widget-container">
                                            <div className="promo-banner-wrapper">
                                                <div className="promo-banner banner-mask banner-hover-zoom color-scheme-light banner-btn-size-default banner-btn-style-default banner-increased-padding wd-with-link">
                                                    <div className="main-wrapp-img">
                                                        <div className="banner-image">
                                                            <img
                                                                loading="lazy"
                                                                decoding="async"
                                                                width="485"
                                                                height="580"
                                                                src="/storage/2025/10/NBH-Tiles.jpg"
                                                                className="attachment-full size-full"
                                                                alt=""
                                                                srcSet="/storage/2025/10/NBH-Tiles.jpg 485w, /storage/2025/10/NBH-Tiles-150x179.jpg 150w, /storage/2025/10/NBH-Tiles-251x300.jpg 251w"
                                                                sizes="auto, (max-width: 485px) 100vw, 485px"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="wrapper-content-banner wd-fill wd-items-bottom wd-justify-left">
                                                        <div className="content-banner text-left">
                                                            <div className="banner-subtitle subtitle-style-default subtitle-color-default wd-fontsize-m" data-elementor-setting-key="subtitle">
                                                                TILES
                                                            </div>
                                                            <div className="banner-inner reset-last-child wd-fontsize-xs" data-elementor-setting-key="content">
                                                                <p><a href="/shop">Shop All</a></p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <a href="/product-category/tiles" className="wd-promo-banner-link wd-fill" aria-label="Banner link"></a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bathroom Banner */}
                                    <div className="elementor-element elementor-element-167f0ef elementor-widget__width-inherit elementor-widget elementor-widget-wd_banner" data-id="167f0ef" data-element_type="widget" data-widget_type="wd_banner.default">
                                        <div className="elementor-widget-container">
                                            <div className="promo-banner-wrapper">
                                                <div className="promo-banner banner-mask banner-hover-zoom color-scheme-light banner-btn-size-default banner-btn-style-default banner-increased-padding wd-with-link">
                                                    <div className="main-wrapp-img">
                                                        <div className="banner-image">
                                                            <img
                                                                loading="lazy"
                                                                decoding="async"
                                                                width="485"
                                                                height="580"
                                                                src="/storage/2025/10/NBH-Bathroom.jpg"
                                                                className="attachment-full size-full"
                                                                alt=""
                                                                srcSet="/storage/2025/10/NBH-Bathroom.jpg 485w, /storage/2025/10/NBH-Bathroom-150x179.jpg 150w, /storage/2025/10/NBH-Bathroom-251x300.jpg 251w"
                                                                sizes="auto, (max-width: 485px) 100vw, 485px"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="wrapper-content-banner wd-fill wd-items-bottom wd-justify-left">
                                                        <div className="content-banner text-left">
                                                            <div className="banner-subtitle subtitle-style-default subtitle-color-default wd-fontsize-m" data-elementor-setting-key="subtitle">
                                                                BATHROOM
                                                            </div>
                                                            <div className="banner-inner reset-last-child wd-fontsize-xs" data-elementor-setting-key="content">
                                                                <p><a href="/shop">Shop All</a></p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <a href="/product-category/baths-wellness" className="wd-promo-banner-link wd-fill" aria-label="Banner link"></a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Best Seller Section */}
                            <div className="elementor-element elementor-element-cb11c62 wd-section-stretch e-flex e-con-boxed e-con e-parent" data-id="cb11c62" data-element_type="container">
                                <div className="e-con-inner">
                                    <div className="elementor-element elementor-element-aba1b1c elementor-widget elementor-widget-heading" data-id="aba1b1c" data-element_type="widget" data-widget_type="heading.default">
                                        <div className="elementor-widget-container">
                                            <h2 className="elementor-heading-title elementor-size-default">NBH HOME</h2>
                                        </div>
                                    </div>
                                    <div className="elementor-element elementor-element-5a33381 elementor-widget elementor-widget-heading" data-id="5a33381" data-element_type="widget" data-widget_type="heading.default">
                                        <div className="elementor-widget-container">
                                            <h2 className="elementor-heading-title elementor-size-default">BEST SELLER</h2>
                                        </div>
                                    </div>

                                    {/* Products Grid */}
                                    <div className="elementor-element elementor-element-products-grid e-flex e-con-boxed e-con e-child" data-id="products-grid" data-element_type="container">
                                        <div className="e-con-inner">

                                            {/* Product 1 - White Countertop */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-label">
                                                        <span className="onsale">20%</span>
                                                    </div>
                                                    <div className="product-image">
                                                        <Link to="/product/white-countertop-basin">
                                                            <img src="/storage/2025/08/picasso-countertop-stone-basin-580mm-p35-53278_zoom-430x430.webp" alt="White Countertop Stone Basin 580mm" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/white-countertop-basin">White Countertop Stone Basin 580mm</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦60,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Product 2 - Flush Door */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-image">
                                                        <Link to="/product/flush-door-steel">
                                                            <img src="/storage/2025/08/Factory-American-Steel-Door-Cheapest-Price-Room-Doors-Metal-Doors-430x408.avif" alt="Flush Door American Steel Room Doors" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/flush-door-steel">Flush Door American Steel Room Doors</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦50,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Product 3 - Golden Bend Basin */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-image">
                                                        <Link to="/product/golden-bend-basin">
                                                            <img src="/storage/2025/08/brass-medium.jpg" alt="Golden bend stainless concealed basin" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/golden-bend-basin">Golden bend stainless concealed basin</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦80,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Product 4 - Tubular Latch */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-label">
                                                        <span className="onsale">25%</span>
                                                    </div>
                                                    <div className="product-image">
                                                        <Link to="/product/tubular-latch">
                                                            <img src="/storage/2025/10/O1CN016kWCSW1fXplo3S0FO_2367584017-430x430.jpg" alt="TUBULAR LATCH / DOOR HANDLE / 57MM" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/tubular-latch">TUBULAR LATCH / DOOR HANDLE / 57MM</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦23,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Product 5 - Porcelain Floor */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-image">
                                                        <Link to="/product/porcelain-floor">
                                                            <img src="/storage/2025/08/120X60-Non-Slip-Ceramicas-Piso-60X60-Ceramic-Flooring-Tiles-430x430.avif" alt="Porcelain Floor/Wall KLIPPER 60.8X60.8" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/porcelain-floor">Porcelain Floor/Wall KLIPPER 60.8X60.8</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦24,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Product 6 - Customised Bathroom */}
                                            <div className="product-item">
                                                <div className="product-wrapper">
                                                    <div className="product-image">
                                                        <Link to="/product/customised-bathroom">
                                                            <img src="/storage/2025/08/WT-04-D-MWHT-LS1_WT-04-D3_standard-1200x623-1-430x430.jpg" alt="Customised Bathroom Wall Hung" />
                                                        </Link>
                                                    </div>
                                                    <div className="product-info">
                                                        <h3 className="product-title">
                                                            <Link to="/product/customised-bathroom">Customised Bathroom Wall Hung</Link>
                                                        </h3>
                                                        <div className="product-price">
                                                            <span className="price">₦64,000.00</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    {/* Shop Best Sellers Button */}
                                    <div className="elementor-element elementor-widget elementor-widget-button" data-element_type="widget">
                                        <div className="elementor-widget-container">
                                            <a className="elementor-button elementor-button-link elementor-size-sm wd-shop-btn" href="/shop">
                                                <span className="elementor-button-content-wrapper">
                                                    <span className="elementor-button-text">SHOP BESTSELLERS</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Showcase Sections */}
                            <div className="elementor-element elementor-element-categories wd-section-stretch e-flex e-con-boxed e-con e-parent">
                                <div className="e-con-inner">

                                    {/* Row 1: Luxury Spa Tubs, Accessories & Fittings, Faucets & Mixers */}
                                    <div className="category-row">
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Luxury-Spa-Tubs.jpg" alt="Luxury Spa Tubs" />
                                                <div className="category-overlay">
                                                    <h3>LUXURY SPA TUBS</h3>
                                                    <a href="/product-category/luxury-spa-tubs" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Accessories-Fittings.jpg" alt="Accessories & Fittings" />
                                                <div className="category-overlay">
                                                    <h3>ACCESSORIES & FITTINGS</h3>
                                                    <a href="/product-category/accessories-fittings" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Faucets-Mixers.jpg" alt="Faucets & Mixers" />
                                                <div className="category-overlay">
                                                    <h3>FAUCETS & MIXERS</h3>
                                                    <a href="/product-category/faucets-mixers" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Row 2: Stone Basins, Premium Porcelain Tiles, Oak & Pine Wooden Doors */}
                                    <div className="category-row">
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Stone-Basins.jpg" alt="Stone Basins" />
                                                <div className="category-overlay">
                                                    <h3>STONE BASINS</h3>
                                                    <a href="/product-category/stone-basins" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Premium-Porcelain-Tiles.jpg" alt="Premium Porcelain Tiles" />
                                                <div className="category-overlay">
                                                    <h3>PREMIUM PORCELAIN TILES</h3>
                                                    <a href="/product-category/premium-porcelain-tiles" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="category-item">
                                            <div className="category-banner">
                                                <img src="/storage/2025/10/NBH-Oak-Pine-Wooden-Doors.jpg" alt="Oak & Pine Wooden Doors" />
                                                <div className="category-overlay">
                                                    <h3>OAK & PINE WOODEN DOORS</h3>
                                                    <a href="/product-category/oak-pine-doors" className="category-link">Shop All</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Blog Posts Section */}
                            <div className="elementor-element elementor-element-blog wd-section-stretch e-flex e-con-boxed e-con e-parent">
                                <div className="e-con-inner">
                                    <div className="elementor-element elementor-widget elementor-widget-heading">
                                        <div className="elementor-widget-container">
                                            <h2 className="elementor-heading-title elementor-size-default">FROM NBH BLOG</h2>
                                        </div>
                                    </div>
                                    <div className="elementor-element elementor-widget elementor-widget-heading">
                                        <div className="elementor-widget-container">
                                            <h2 className="elementor-heading-title elementor-size-default">BLOG POSTS</h2>
                                        </div>
                                    </div>

                                    {/* Blog Posts Grid */}
                                    <div className="blog-posts-grid">

                                        {/* Blog Post 1 */}
                                        <div className="blog-post-item">
                                            <div className="blog-post-wrapper">
                                                <div className="blog-post-image">
                                                    <img src="/storage/2025/10/photo-1600328604921-300918f36018-430x430.avif" alt="Future-Proof Your Home" />
                                                    <div className="blog-post-meta">
                                                        <span className="author">Michael Akinwumi</span>
                                                    </div>
                                                </div>
                                                <div className="blog-post-content">
                                                    <div className="blog-post-category">Inspiration</div>
                                                    <div className="blog-post-date">22 Aug 2025</div>
                                                    <h3 className="blog-post-title">Future-Proof Your Home with Premium Tiles, Doors & Fittings</h3>
                                                    <p className="blog-post-excerpt">In today's fast-changing world, home design is no longer just about appearances—it's about sustainability, durability, and em...</p>
                                                    <a href="/blog/future-proof-home" className="blog-post-link">CONTINUE READING</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Blog Post 2 */}
                                        <div className="blog-post-item">
                                            <div className="blog-post-wrapper">
                                                <div className="blog-post-image">
                                                    <img src="/storage/2025/10/photo-1606170033648-5d55a3edf314-430x430.avif" alt="Choosing the Best Tiles" />
                                                    <div className="blog-post-meta">
                                                        <span className="author">Michael Akinwumi</span>
                                                    </div>
                                                </div>
                                                <div className="blog-post-content">
                                                    <div className="blog-post-category">Decoration</div>
                                                    <div className="blog-post-date">22 Aug 2025</div>
                                                    <h3 className="blog-post-title">Choosing the Best Tiles, Doors & fittings for Your Dream Home</h3>
                                                    <p className="blog-post-excerpt">A dream home isn't built overnight. It's the result of thoughtful decision—selecting materials that combine beauty, durability...</p>
                                                    <a href="/blog/choosing-best-tiles" className="blog-post-link">CONTINUE READING</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Blog Post 3 */}
                                        <div className="blog-post-item">
                                            <div className="blog-post-wrapper">
                                                <div className="blog-post-image">
                                                    <img src="/storage/2025/10/photo-1708424230529-7933b11425fc-430x430.avif" alt="Elevate Your Home" />
                                                    <div className="blog-post-meta">
                                                        <span className="author">Fashion Trends</span>
                                                    </div>
                                                </div>
                                                <div className="blog-post-content">
                                                    <div className="blog-post-category">Inspiration</div>
                                                    <div className="blog-post-date">22 Aug 2025</div>
                                                    <h3 className="blog-post-title">Elevate Your Home with Doors, Tiles & Fittings from NBH STORE</h3>
                                                    <p className="blog-post-excerpt">Introduction The Power of Beautiful Home Your home is more than just four walls and a roof - it's a reflection of your per...</p>
                                                    <a href="/blog/elevate-your-home" className="blog-post-link">CONTINUE READING</a>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* View All Button */}
                                    <div className="elementor-element elementor-widget elementor-widget-button">
                                        <div className="elementor-widget-container">
                                            <a className="elementor-button elementor-button-link elementor-size-sm wd-blog-btn" href="/blog">
                                                <span className="elementor-button-content-wrapper">
                                                    <span className="elementor-button-text">VIEW ALL</span>
                                                </span>
                                            </a>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>

                    </main>
                </div>

                {/* Footer Component */}
                <Footer />

            </div>
        </div>
    );
}

export default Home;

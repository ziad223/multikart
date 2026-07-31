'use client';

import React, { useState, useEffect } from 'react';

export default function MultikartProductPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('brown');
  const [activeTab, setActiveTab] = useState('description');
  const [activeAccordion, setActiveAccordion] = useState<string | null>('info');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNavMenuOpen, setIsNavMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  // Live Purchase Toast state & timers (40s initial, 60s recurring on close)
  const [isLiveToastVisible, setIsLiveToastVisible] = useState(false);
  const [isStickyBarVisible, setIsStickyBarVisible] = useState(true);

  useEffect(() => {
    // Show initially after 40 seconds
    const initialTimer = setTimeout(() => {
      setIsLiveToastVisible(true);
    }, 40000);

    return () => clearTimeout(initialTimer);
  }, []);

  const handleCloseLiveToast = () => {
    setIsLiveToastVisible(false);
    // After closing via X, re-show every 60 seconds (1 minute)
    setTimeout(() => {
      setIsLiveToastVisible(true);
    }, 60000);
  };

  // Edit item modal state
  const [editingCartItem, setEditingCartItem] = useState<{
    id: number;
    name: string;
    price: number;
    color: string;
    qty: number;
  } | null>(null);

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Couture Edge',
      price: 6.74,
      color: 'blue',
      qty: 1,
      image: '/images/product/17.jpg'
    },
    {
      id: 2,
      name: 'Classic Jacket',
      price: 7.84,
      color: 'red',
      qty: 1,
      image: '/images/product/20.jpg'
    },
    {
      id: 3,
      name: 'Urban Chic',
      price: 3.84,
      color: 'blue',
      qty: 2,
      image: '/images/product/21.jpg'
    }
  ]);

  const searchProducts = [
    {
      id: 101,
      name: 'Glamour Gaze',
      rawPrice: 2.79,
      category: 'Boyfriend Shirts',
      price: '$ 2.79',
      originalPrice: '$3.00',
      discount: '7% Off',
      offer: 'Limited Time Offer: 4% off',
      rating: 2.5,
      tag: 'Exclusive',
      colors: ['#fbf1db', '#cca56d', '#dddddd'],
      moreColors: '+2',
      image: '/images/search/1.jpg'
    },
    {
      id: 102,
      name: 'VogueVista',
      rawPrice: 5.60,
      category: 'Chic Crop Top',
      price: '$ 5.60',
      originalPrice: '$6.80',
      discount: '5% Off',
      offer: 'Limited Time Offer: 25% off',
      rating: 6.5,
      image: '/images/search/2.jpg'
    },
    {
      id: 103,
      name: 'Urban Chic',
      rawPrice: 3.80,
      category: 'Classic Jacket',
      price: '$ 3.80',
      offer: 'Limited Time Offer: 10% off',
      rating: 3.7,
      image: '/images/search/3.jpg'
    },
    {
      id: 104,
      name: 'Couture Edge',
      rawPrice: 3.00,
      category: 'Versatile Shacket',
      price: '$ 3.00',
      offer: 'Limited Time Offer: 12% off',
      rating: 8.7,
      image: '/images/search/4.jpg'
    }
  ];

  const cartTotalItemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartSubTotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0).toFixed(2);

  const handleAddToCart = (productName: string, price: number = 5.00, img: string = '/images/search/1.jpg') => {
    setCartItems(prev => {
      const existing = prev.find(item => item.name === productName);
      if (existing) {
        return prev.map(item => item.name === productName ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: Date.now(), name: productName, price: price, color: 'blue', qty: 1, image: img }];
    });

    setToastMessage(`تم إضافة المنتج "${productName}" إلى السلة بنجاح!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleOpenEditModal = (item: { id: number; name: string; price: number; color?: string; qty: number }) => {
    setEditingCartItem({
      id: item.id,
      name: item.name,
      price: item.price,
      color: item.color || 'blue',
      qty: item.qty
    });
  };

  const handleSaveEditModal = () => {
    if (!editingCartItem) return;
    setCartItems(prev => prev.map(item => {
      if (item.id === editingCartItem.id) {
        return {
          ...item,
          qty: editingCartItem.qty,
          color: editingCartItem.color
        };
      }
      return item;
    }));
    setEditingCartItem(null);
    setToastMessage(`تم تحديث بيانات المنتج بنجاح!`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const filteredProducts = searchProducts.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSubMenu = (menuName: string) => {
    setOpenSubMenu(prev => prev === menuName ? null : menuName);
  };

  const productImages = {
    brown: {
      main: '/images/product/17.jpg',
      thumbs: ['/images/product/17.jpg', '/images/product/20.jpg', '/images/product/21.jpg']
    },
    blue: {
      main: '/images/product/20.jpg',
      thumbs: ['/images/product/20.jpg', '/images/product/17.jpg', '/images/product/21.jpg']
    },
    green: {
      main: '/images/product/21.jpg',
      thumbs: ['/images/product/21.jpg', '/images/product/17.jpg', '/images/product/20.jpg']
    }
  };

  const [activeMainImage, setActiveMainImage] = useState(productImages.brown.main);

  const handleColorChange = (color: 'brown' | 'blue' | 'green') => {
    setSelectedColor(color);
    setActiveMainImage(productImages[color].main);
  };

  const handlePrevImage = () => {
    const currentThumbs = productImages[selectedColor as keyof typeof productImages].thumbs;
    const currentIndex = currentThumbs.indexOf(activeMainImage);
    const prevIndex = (currentIndex - 1 + currentThumbs.length) % currentThumbs.length;
    setActiveMainImage(currentThumbs[prevIndex]);
  };

  const handleNextImage = () => {
    const currentThumbs = productImages[selectedColor as keyof typeof productImages].thumbs;
    const currentIndex = currentThumbs.indexOf(activeMainImage);
    const nextIndex = (currentIndex + 1) % currentThumbs.length;
    setActiveMainImage(currentThumbs[nextIndex]);
  };

  const relatedProducts = [
    {
      id: 1,
      name: 'Glamour Gaze',
      category: 'Purple Mini Dress',
      price: '$ 4.34',
      rawPrice: 4.34,
      originalPrice: '$5.00',
      discount: '5% Off',
      rating: 4.5,
      image: '/images/related/5.jpg'
    },
    {
      id: 2,
      name: 'Couture Edge',
      category: 'Chic Mini Dress',
      price: '$ 3.40',
      rawPrice: 3.40,
      rating: 4.5,
      image: '/images/related/6.jpg'
    },
    {
      id: 3,
      name: 'Urban Chic',
      category: 'Stripped Bodycon Dress',
      price: '$ 2.10',
      rawPrice: 2.10,
      rating: 4.5,
      image: '/images/related/7.jpg'
    },
    {
      id: 4,
      name: 'Couture Edge',
      category: 'Tie and Dye Chiffon Top',
      price: '$ 2.79',
      rawPrice: 2.79,
      originalPrice: '$3.00',
      discount: '7% Off',
      rating: 4.5,
      image: '/images/related/8.jpg'
    },
    {
      id: 5,
      name: 'Glamour Gaze',
      category: 'Chic Crop Top',
      price: '$ 5.60',
      rawPrice: 5.60,
      rating: 4.5,
      image: '/images/related/9.jpg'
    }
  ];

  return (
    <div className="bg-white min-vh-100 d-flex flex-column position-relative">
      {/* Side Floating Customize Tab */}
      <div className="side-customize-bar">
        <i className="bi bi-sliders me-1"></i> Customize
      </div>

      {/* Top Header Dark */}
      <div className="top-header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6">
              <div className="d-flex align-items-center gap-3">
                <span>Welcome to Our store Multikart</span>
                <span><i className="ri-phone-fill me-1"></i> Call Us: 123 - 456 - 7890</span>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 text-end">
              <div className="d-flex align-items-center justify-content-end gap-4">
                <a href="#"><i className="ri-heart-fill"></i></a>
                <div className="position-relative account-dropdown-parent">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <i className="ri-user-fill me-1"></i> My Account
                  </a>
                  <ul className="account-hover-menu">
                    <li><a href="#" onClick={(e) => e.preventDefault()}>Login</a></li>
                    <li><a href="#" onClick={(e) => e.preventDefault()}>Register</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offcanvas Left Sidebar Menu (Matching Screenshot 2 100%) */}
      <div className={`mobile-offcanvas-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="sidebar-back-header" onClick={() => setIsMobileMenuOpen(false)}>
          <i className="ri-arrow-left-s-line"></i> BACK
        </div>
        <ul className="sidebar-menu-list">
          {/* Clothing Accordion */}
          <li className={`menu-accordion-item ${openSubMenu === 'left_clothing' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('left_clothing'); }}
            >
              <span className={openSubMenu === 'left_clothing' ? 'text-peach' : ''}>Clothing</span>
              <i className={openSubMenu === 'left_clothing' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'left_clothing' && (
              <div className="menu-accordion-content ps-3 py-2">
                <ul className="submenu-sublist list-unstyled m-0">
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Womens Wear</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Mens Wear</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Kids Wear</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Bags Accordion */}
          <li className={`menu-accordion-item ${openSubMenu === 'left_bags' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('left_bags'); }}
            >
              <span className={openSubMenu === 'left_bags' ? 'text-peach' : ''}>Bags</span>
              <i className={openSubMenu === 'left_bags' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'left_bags' && (
              <div className="menu-accordion-content ps-3 py-2">
                <ul className="submenu-sublist list-unstyled m-0">
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Handbags</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Backpacks</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Wallets</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Footwear Accordion */}
          <li className={`menu-accordion-item ${openSubMenu === 'left_footwear' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('left_footwear'); }}
            >
              <span className={openSubMenu === 'left_footwear' ? 'text-peach' : ''}>Footwear</span>
              <i className={openSubMenu === 'left_footwear' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'left_footwear' && (
              <div className="menu-accordion-content ps-3 py-2">
                <ul className="submenu-sublist list-unstyled m-0">
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Sports Shoes</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Formal Shoes</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Sandals & Floaters</a></li>
                </ul>
              </div>
            )}
          </li>

          <li><a href="#">Watches</a></li>

          {/* Accessories Accordion */}
          <li className={`menu-accordion-item ${openSubMenu === 'left_accessories' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('left_accessories'); }}
            >
              <span className={openSubMenu === 'left_accessories' ? 'text-peach' : ''}>Accessories</span>
              <i className={openSubMenu === 'left_accessories' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'left_accessories' && (
              <div className="menu-accordion-content ps-3 py-2">
                <ul className="submenu-sublist list-unstyled m-0">
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Sunglasses</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Belts & Caps</a></li>
                </ul>
              </div>
            )}
          </li>

          <li><a href="#">House Of Design</a></li>

          {/* Beauty Accordion */}
          <li className={`menu-accordion-item ${openSubMenu === 'left_beauty' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('left_beauty'); }}
            >
              <span className={openSubMenu === 'left_beauty' ? 'text-peach' : ''}>Beauty & Personal Care</span>
              <i className={openSubMenu === 'left_beauty' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'left_beauty' && (
              <div className="menu-accordion-content ps-3 py-2">
                <ul className="submenu-sublist list-unstyled m-0">
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Makeup</a></li>
                  <li className="py-1"><a href="#" className="text-secondary text-decoration-none fs-7">Skincare</a></li>
                </ul>
              </div>
            )}
          </li>

          <li><a href="#">Home & Decor</a></li>
          <li><a href="#">Kitchen</a></li>
        </ul>
      </div>

      {/* Offcanvas Right Navigation Menu (Matching Screenshot 2 100%) */}
      <div className={`mobile-right-menu-drawer ${isNavMenuOpen ? 'active' : ''}`}>
        <div className="menu-drawer-header">
          <span className="menu-drawer-title">MENU</span>
          <i className="ri-close-line menu-drawer-close" onClick={() => setIsNavMenuOpen(false)}></i>
        </div>
        <ul className="menu-drawer-list">
          <li><a href="#">Home</a></li>
          
          {/* Feature Accordion Item */}
          <li className={`menu-accordion-item ${openSubMenu === 'feature' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('feature'); }}
            >
              <span className={openSubMenu === 'feature' ? 'text-peach' : ''}>
                Feature <span className="badge-new-orange ms-1">NEW</span>
              </span>
              <i className={openSubMenu === 'feature' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'feature' && (
              <div className="menu-accordion-content">
                <h6 className="submenu-heading">Invoice Template</h6>
                <ul className="submenu-sublist">
                  <li><a href="#">Invoice 1</a></li>
                  <li><a href="#">Invoice 2</a></li>
                  <li><a href="#">Invoice 3</a></li>
                  <li><a href="#">Invoice 4</a></li>
                  <li><a href="#">Invoice 5</a></li>
                </ul>

                <h6 className="submenu-heading mt-3">Elements</h6>
                <ul className="submenu-sublist">
                  <li><a href="#">Elements Page <i className="ri-flashlight-fill text-warning ms-1"></i></a></li>
                </ul>

                <h6 className="submenu-heading mt-3">Email Template</h6>
                <ul className="submenu-sublist">
                  <li><a href="#">Welcome</a></li>
                  <li><a href="#">Announcement</a></li>
                  <li><a href="#">Abandonment</a></li>
                  <li><a href="#">Offer</a></li>
                  <li><a href="#">Offer 2</a></li>
                  <li><a href="#">Review</a></li>
                  <li><a href="#">Featured Product</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Shop Accordion Item */}
          <li className={`menu-accordion-item ${openSubMenu === 'shop' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('shop'); }}
            >
              <span className={openSubMenu === 'shop' ? 'text-peach' : ''}>Shop</span>
              <i className={openSubMenu === 'shop' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'shop' && (
              <div className="menu-accordion-content">
                <ul className="submenu-sublist">
                  <li><a href="#">Tab Style</a></li>
                  <li><a href="#">Top Filter</a></li>
                  <li><a href="#">Modern</a></li>
                  <li><a href="#">Left Sidebar</a></li>
                  <li><a href="#">Right Sidebar</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Product Accordion Item */}
          <li className={`menu-accordion-item ${openSubMenu === 'product' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('product'); }}
            >
              <span className={openSubMenu === 'product' ? 'text-peach' : ''}>Product</span>
              <i className={openSubMenu === 'product' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'product' && (
              <div className="menu-accordion-content">
                <h6 className="submenu-heading">Product Page</h6>
                <ul className="submenu-sublist">
                  <li><a href="#">Product Thumbnail</a></li>
                  <li><a href="#">Product Image</a></li>
                  <li><a href="#">Product Slider</a></li>
                  <li><a href="#">Product Accordion</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Pages Accordion Item */}
          <li className={`menu-accordion-item ${openSubMenu === 'pages' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('pages'); }}
            >
              <span className={openSubMenu === 'pages' ? 'text-peach' : ''}>Pages</span>
              <i className={openSubMenu === 'pages' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'pages' && (
              <div className="menu-accordion-content">
                <ul className="submenu-sublist">
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Search</a></li>
                  <li><a href="#">Review</a></li>
                  <li><a href="#">FAQ</a></li>
                </ul>
              </div>
            )}
          </li>

          {/* Blog Accordion Item */}
          <li className={`menu-accordion-item ${openSubMenu === 'blog' ? 'active' : ''}`}>
            <a 
              href="#" 
              className="d-flex align-items-center justify-content-between"
              onClick={(e) => { e.preventDefault(); toggleSubMenu('blog'); }}
            >
              <span className={openSubMenu === 'blog' ? 'text-peach' : ''}>Blog</span>
              <i className={openSubMenu === 'blog' ? 'ri-subtract-line text-peach' : 'ri-add-line'}></i>
            </a>
            {openSubMenu === 'blog' && (
              <div className="menu-accordion-content">
                <ul className="submenu-sublist">
                  <li><a href="#">Left Sidebar</a></li>
                  <li><a href="#">Right Sidebar</a></li>
                  <li><a href="#">No Sidebar</a></li>
                  <li><a href="#">Blog Details</a></li>
                </ul>
              </div>
            )}
          </li>
        </ul>
      </div>

      {/* Backdrop overlay for drawers */}
      {(isMobileMenuOpen || isNavMenuOpen || isCartDrawerOpen) && (
        <div 
          className="drawer-backdrop" 
          onClick={() => { setIsMobileMenuOpen(false); setIsNavMenuOpen(false); setIsCartDrawerOpen(false); }}
        />
      )}

      {/* Offcanvas Right Cart Drawer (Matching Screenshot 100%) */}
      <div className={`offcanvas-cart-drawer ${isCartDrawerOpen ? 'active' : ''}`}>
        <div className="cart-drawer-header">
          <h5 className="cart-drawer-title">My Cart ({cartTotalItemsCount})</h5>
          <i className="ri-close-line cart-drawer-close" onClick={() => setIsCartDrawerOpen(false)}></i>
        </div>

        <div className="cart-drawer-body">
          {/* Shipping Progress */}
          <div className="cart-shipping-notice">
            <p className="shipping-text">Spend $20.96 More And Enjoy Free Shipping!</p>
            <div className="shipping-progress-bar">
              <div className="shipping-progress-fill" style={{ width: '65%' }}></div>
              <div className="shipping-truck-icon" style={{ left: '65%' }}>
                <i className="ri-truck-fill"></i>
              </div>
            </div>
          </div>

          {/* Clear Cart Button */}
          {cartItems.length > 0 && (
            <div className="text-end my-2">
              <button className="btn-clear-cart" onClick={handleClearCart}>
                Clear Cart
              </button>
            </div>
          )}

          {/* Cart Items List */}
          <div className="cart-items-wrapper">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div className="cart-item-row" key={item.id}>
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <div className="d-flex justify-content-between align-items-start">
                      <h6 className="cart-item-name">{item.name}</h6>
                      <div className="d-flex gap-2">
                        <button className="cart-item-action-icon" title="Edit" onClick={() => handleOpenEditModal(item)}><i className="ri-pencil-line"></i></button>
                        <button className="cart-item-action-icon text-danger" title="Remove" onClick={() => handleRemoveCartItem(item.id)}><i className="ri-delete-bin-line"></i></button>
                      </div>
                    </div>
                    <p className="cart-item-price-qty">{item.qty} X ${item.price.toFixed(2)}</p>

                    <div className="cart-qty-counter ms-auto">
                      <button className="qty-btn" onClick={() => handleUpdateQty(item.id, -1)}>-</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => handleUpdateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-5 text-muted">
                <i className="ri-shopping-bag-line fs-1 d-block mb-2"></i>
                السلة فارغة حالياً
              </div>
            )}
          </div>
        </div>

        {/* Footer Subtotal & Action Buttons */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="subtotal-label">Sub Total :</span>
              <span className="subtotal-amount">${cartSubTotal}</span>
            </div>

            <div className="d-flex gap-2">
              <button className="btn-cart-view">View Cart</button>
              <button className="btn-cart-checkout">Check Out</button>
            </div>
          </div>
        )}
      </div>

      {/* Main Header Navbar */}
      <header className="main-header">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center main-header-content">
            
            {/* Left: Brand Logo & Hamburger */}
            <div className="d-flex align-items-center">
              <i 
                className="ri-bar-chart-horizontal-line sidebar-bar-icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              ></i>
              <a href="#" className="brand-logo-wrapper">
                <img src="/images/logo.png" alt="Multikart Logo" className="brand-logo-img" />
              </a>
            </div>

            {/* Right Aligned Navigation Links & Icons */}
            <div className="menu-right-container">
              <nav className="d-none d-lg-block">
                <ul className="main-nav-ul">
                  <li><a href="#">Home</a></li>
                  
                  {/* Mega Menu Feature (Matching Screenshot 1 100%) */}
                  <li className="has-mega-menu">
                    <a href="#">
                      Feature
                      <span className="lable-nav-new">new</span>
                      <i className="ri-arrow-down-s-line"></i>
                    </a>
                    
                    {/* Mega Menu Grid Dropdown */}
                    <div className="mega-menu-feature">
                      <div className="container">
                        <div className="row g-4">
                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Invoice Template</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Invoice 1</a></li>
                              <li><a href="#">Invoice 2</a></li>
                              <li><a href="#">Invoice 3</a></li>
                              <li><a href="#">Invoice 4</a></li>
                              <li><a href="#">Invoice 5</a></li>
                            </ul>
                            <h6 className="mega-menu-feature-title mt-4">Elements</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Elements Page <i className="ri-flashlight-fill icon-lightning"></i></a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Email Template</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Welcome</a></li>
                              <li><a href="#">Announcement</a></li>
                              <li><a href="#">Abandonment</a></li>
                              <li><a href="#">Offer</a></li>
                              <li><a href="#">Offer 2</a></li>
                              <li><a href="#">Review</a></li>
                              <li><a href="#">Featured Product</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Email Template</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Black Friday</a></li>
                              <li><a href="#">Christmas</a></li>
                              <li><a href="#">Cyber-Monday</a></li>
                              <li><a href="#">Flash Sale</a></li>
                              <li><a href="#">Order Success</a></li>
                              <li><a href="#">Order Success 2</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Cookie Bar</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Bottom <i className="ri-flashlight-fill icon-lightning"></i></a></li>
                              <li><a href="#">Bottom Left</a></li>
                              <li><a href="#">Bottom Right</a></li>
                            </ul>
                            <h6 className="mega-menu-feature-title mt-4">Search</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Ajax Search <i className="ri-flashlight-fill icon-lightning"></i></a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Model</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Newsletter</a></li>
                              <li><a href="#">Exit <i className="ri-flashlight-fill icon-lightning"></i></a></li>
                              <li><a href="#">Christmas</a></li>
                              <li><a href="#">Black Friday</a></li>
                              <li><a href="#">Cyber Monday</a></li>
                              <li><a href="#">New Year</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Add To Cart</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Cart Modal Popup</a></li>
                              <li><a href="#">Cart Top</a></li>
                              <li><a href="#">Cart Bottom</a></li>
                              <li><a href="#">Cart Left</a></li>
                              <li><a href="#">Cart Right</a></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Shop Dropdown (Matching Screenshot 1) */}
                  <li>
                    <a href="#">Shop <i className="ri-arrow-down-s-line"></i></a>
                    <ul className="dropdown-menu-custom">
                      <li><a href="#" className="d-flex align-items-center justify-content-between">Tab Style <span className="badge-new-orange ms-2">NEW</span></a></li>
                      <li><a href="#">Top Filter</a></li>
                      <li><a href="#">Modern</a></li>
                      <li><a href="#">Left Sidebar</a></li>
                      <li><a href="#">Right Sidebar</a></li>
                      <li><a href="#">No Sidebar</a></li>
                      <li><a href="#">Category Slider</a></li>
                      <li><a href="#">Sidebar Popup</a></li>
                      <li><a href="#">Metro</a></li>
                      <li><a href="#">Full Width</a></li>
                      <li><a href="#">Load More</a></li>
                      <li><a href="#">Two Grid</a></li>
                      <li><a href="#">Three Grid</a></li>
                      <li><a href="#">Four Grid</a></li>
                      <li><a href="#">List View</a></li>
                    </ul>
                  </li>

                  {/* Product Full Mega Menu (Matching Screenshot 2) */}
                  <li className="has-mega-menu">
                    <a href="#">Product <i className="ri-arrow-down-s-line"></i></a>
                    <div className="mega-menu-feature">
                      <div className="container">
                        <div className="row g-4">
                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Page</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Product Thumbnail</a></li>
                              <li><a href="#">Product Image</a></li>
                              <li><a href="#">Product Slider</a></li>
                              <li><a href="#">Product Accordion</a></li>
                              <li><a href="#">Product Sticky</a></li>
                              <li><a href="#">Product Vertical Tab</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Page</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Product Sidebar Left</a></li>
                              <li><a href="#">Product Sidebar Right</a></li>
                              <li><a href="#">Product No Sidebar</a></li>
                              <li><a href="#">Product Column Thumbnail</a></li>
                              <li><a href="#">Product Thumbnail Image ...</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Variants Style</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Variant Rectangle</a></li>
                              <li><a href="#">Variant Circle</a></li>
                              <li><a href="#">Variant Image Swatch</a></li>
                              <li><a href="#">Variant Color</a></li>
                              <li><a href="#">Variant Radio Button</a></li>
                              <li><a href="#">Variant Dropdown</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Features</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Product Simple</a></li>
                              <li><a href="#">Product Classified</a></li>
                              <li><a href="#">Size Chart</a></li>
                              <li><a href="#">Delivery & Return</a></li>
                              <li><a href="#">Product Review</a></li>
                              <li><a href="#">Ask An Expert</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Features</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Bundle (Cross Sale)</a></li>
                              <li><a href="#">Hot Stock Progress</a></li>
                              <li><a href="#">Out Stock</a></li>
                              <li><a href="#">Sale Countdown</a></li>
                              <li><a href="#">Product Zoom</a></li>
                            </ul>
                          </div>

                          <div className="col-2">
                            <h6 className="mega-menu-feature-title">Product Features</h6>
                            <ul className="mega-menu-feature-list">
                              <li><a href="#">Sticky Checkout</a></li>
                              <li><a href="#">Secure Checkout</a></li>
                              <li><a href="#">Social Share</a></li>
                              <li><a href="#">Related Products</a></li>
                              <li><a href="#">Wishlist & Compare</a></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Pages Dropdown (Matching Screenshot 3) */}
                  <li>
                    <a href="#">Pages <i className="ri-arrow-down-s-line"></i></a>
                    <ul className="dropdown-menu-custom">
                      <li><a href="#" className="d-flex align-items-center justify-content-between">Vendor <i className="ri-arrow-right-s-line"></i></a></li>
                      <li><a href="#" className="d-flex align-items-center justify-content-between">Account <i className="ri-arrow-right-s-line"></i></a></li>
                      <li><a href="#" className="d-flex align-items-center justify-content-between">Portfolio <i className="ri-arrow-right-s-line"></i></a></li>
                      <li><a href="#">About Us</a></li>
                      <li><a href="#">Search</a></li>
                      <li><a href="#">Review</a></li>
                      <li><a href="#" className="d-flex align-items-center justify-content-between">Compare <i className="ri-arrow-right-s-line"></i></a></li>
                      <li><a href="#">Collection</a></li>
                      <li><a href="#">Lookbook</a></li>
                      <li><a href="#">Site Map</a></li>
                      <li><a href="#">404</a></li>
                      <li><a href="#">Coming Soon</a></li>
                      <li><a href="#">FAQ</a></li>
                    </ul>
                  </li>

                  {/* Blog Dropdown (Matching Screenshot 4) */}
                  <li>
                    <a href="#">Blog <i className="ri-arrow-down-s-line"></i></a>
                    <ul className="dropdown-menu-custom">
                      <li><a href="#">Left Sidebar</a></li>
                      <li><a href="#">Right Sidebar</a></li>
                      <li><a href="#">No Sidebar</a></li>
                      <li><a href="#">Blog Details</a></li>
                    </ul>
                  </li>
                </ul>
              </nav>

              {/* Action Icons Desktop */}
              <ul className="icon-nav-ul d-none d-lg-flex">
                <li onClick={() => setIsSearchOpen(true)} style={{ cursor: 'pointer' }} title="Search"><i className="ri-search-line"></i></li>
                
                {/* Language & Currency Dropdown matching User Screenshot 100% */}
                <li className="position-relative settings-dropdown-parent" style={{ cursor: 'pointer' }}>
                  <i className="ri-equalizer-2-line"></i>
                  <div className="settings-hover-menu">
                    <h6 className="settings-group-title">Language</h6>
                    <ul className="settings-group-list">
                      <li><a href="#" onClick={(e) => e.preventDefault()}>English</a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}>French</a></li>
                    </ul>

                    <h6 className="settings-group-title mt-3">Currency</h6>
                    <ul className="settings-group-list">
                      <li><a href="#" onClick={(e) => e.preventDefault()}>Euro</a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}>Rupees</a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}>Pound</a></li>
                      <li><a href="#" onClick={(e) => e.preventDefault()}>Dollar</a></li>
                    </ul>
                  </div>
                </li>

                <li className="position-relative" onClick={() => setIsCartDrawerOpen(true)} style={{ cursor: 'pointer' }} title="My Cart">
                  <i className="ri-shopping-cart-line"></i>
                  <span className="cart-badge-count">{cartTotalItemsCount}</span>
                </li>
              </ul>

              {/* Mobile Right Nav Hamburger Icon */}
              <div className="d-lg-none text-end">
                <i 
                  className="ri-menu-3-line mobile-nav-menu-icon" 
                  onClick={() => setIsNavMenuOpen(true)}
                ></i>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (Matching Screenshot 1 & 2 100%) */}
      <div className="mobile-bottom-navbar d-lg-none">
        <a href="#" className="bottom-nav-item" onClick={(e) => { e.preventDefault(); setIsSearchOpen(true); }}>
          <i className="ri-search-line"></i>
        </a>
        <a href="#" className="bottom-nav-item">
          <i className="ri-heart-line"></i>
        </a>
        <a href="#" className="bottom-nav-item position-relative" onClick={(e) => { e.preventDefault(); setIsCartDrawerOpen(true); }}>
          <i className="ri-shopping-cart-line"></i>
          <span className="bottom-cart-badge">{cartTotalItemsCount}</span>
        </a>
        <a href="#" className="bottom-nav-item">
          <i className="ri-user-line"></i>
        </a>
        <a href="#" className="bottom-nav-item">
          <i className="ri-settings-4-line"></i>
        </a>
      </div>

      {/* Full-Screen / Large Overlay Search Modal (100% Match Multikart) */}
      {isSearchOpen && (
        <div className="search-modal-overlay">
          <div className="search-modal-container">
            {/* Header */}
            <div className="search-modal-header">
              <h4 className="search-modal-title">Search in store</h4>
              <button className="search-modal-close" onClick={() => setIsSearchOpen(false)}>
                <i className="ri-close-line"></i>
              </button>
            </div>

            {/* Input Search Field */}
            <div className="search-modal-body">
              <div className="search-input-wrapper">
                <input 
                  type="text" 
                  className="form-control search-modal-input" 
                  placeholder="Search with brands and categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <i className="ri-search-line search-modal-icon"></i>
              </div>

              {/* Top search tags */}
              <div className="top-search-tags mt-3 text-center">
                <span className="top-search-label">Top search:</span>
                <a href="#" onClick={(e) => { e.preventDefault(); setSearchQuery('Baby'); }}>Baby Essentials</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setSearchQuery('Bag'); }}>Bag Emporium</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setSearchQuery('Bags'); }}>Bags</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setSearchQuery('Books'); }}>Books</a>
              </div>

              {/* Most Searched Section */}
              <div className="most-searched-section mt-4">
                <h5 className="most-searched-title">Most Searched</h5>
                
                <div className="row g-3 g-md-4 mt-2">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => (
                      <div className="col-12 col-sm-6 col-md-3" key={p.id}>
                        <div 
                          className="search-product-card style-pointer"
                          onClick={() => handleAddToCart(p.name)}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="search-product-img-box">
                            {p.tag && <span className="search-ribbon-tag">{p.tag}</span>}
                            <img src={p.image} alt={p.name} className="img-fluid search-product-img" />
                            
                            <span className="search-rating-badge">
                              <i className="ri-star-fill text-warning me-1"></i> {p.rating}
                            </span>

                            {/* Hover Sliding Action Icons (Matches Screenshot 2) */}
                            <div className="search-hover-actions">
                              <button className="action-btn" title="Add to Wishlist" onClick={(e) => { e.stopPropagation(); handleAddToCart(p.name); }}><i className="ri-heart-line"></i></button>
                              <button className="action-btn" title="Add to Cart" onClick={(e) => { e.stopPropagation(); handleAddToCart(p.name); }}><i className="ri-shopping-cart-line"></i></button>
                              <button className="action-btn" title="Quick View" onClick={(e) => e.stopPropagation()}><i className="ri-eye-line"></i></button>
                              <button className="action-btn" title="Compare" onClick={(e) => e.stopPropagation()}><i className="ri-refresh-line"></i></button>
                            </div>
                          </div>

                          <div className="search-product-info pt-3">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <h6 className="search-p-name mb-0">{p.name}</h6>
                              {p.colors && (
                                <div className="d-flex align-items-center gap-1">
                                  {p.colors.map((c, i) => (
                                    <span key={i} className="search-color-dot" style={{ backgroundColor: c }}></span>
                                  ))}
                                  {p.moreColors && <span className="search-more-colors">{p.moreColors}</span>}
                                </div>
                              )}
                            </div>
                            <p className="search-p-cat">{p.category}</p>

                            <div className="search-price-box">
                              <span className="search-price-main">{p.price}</span>
                              {p.originalPrice && <span className="search-price-old">{p.originalPrice}</span>}
                              {p.discount && <span className="search-price-discount">{p.discount}</span>}
                            </div>

                            {p.offer && (
                              <div className="offer-marquee-container">
                                <div className="offer-marquee-track">
                                  <span className="offer-item"><i className="ri-price-tag-3-fill me-1 text-peach"></i> {p.offer}</span>
                                  <span className="offer-item"><i className="ri-price-tag-3-fill me-1 text-peach"></i> {p.offer}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-12 text-center py-4 text-muted">
                      لا توجد نتائج بحث مطابقة لـ "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Edit Cart Item Modal (Matching User Screenshot 100%) */}
      {editingCartItem && (
        <div className="search-modal-overlay style-z-top">
          <div className="quick-edit-modal-box">
            <button className="quick-edit-close-btn" onClick={() => setEditingCartItem(null)}>
              <i className="ri-close-line"></i>
            </button>

            <h5 className="quick-edit-title">{editingCartItem.name} ({editingCartItem.color === 'red' ? 'Red' : editingCartItem.color === 'green' ? 'Green' : 'Blue'})</h5>

            <div className="d-flex align-items-center gap-2 my-2">
              <span className="quick-edit-price">${editingCartItem.price.toFixed(2)}</span>
              <span className="quick-edit-discount-badge">5% off</span>
            </div>

            <div className="d-flex align-items-center gap-3 my-3">
              <span className="quick-edit-label">Color:</span>
              <div className="color-box-container">
                <span 
                  className={`color-picker-dot color-red ${editingCartItem.color === 'red' ? 'active' : ''}`}
                  onClick={() => setEditingCartItem({ ...editingCartItem, color: 'red' })}
                ></span>
                <span 
                  className={`color-picker-dot color-green ${editingCartItem.color === 'green' ? 'active' : ''}`}
                  onClick={() => setEditingCartItem({ ...editingCartItem, color: 'green' })}
                ></span>
                <span 
                  className={`color-picker-dot color-blue ${editingCartItem.color === 'blue' ? 'active' : ''}`}
                  onClick={() => setEditingCartItem({ ...editingCartItem, color: 'blue' })}
                ></span>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3 mt-4">
              <div className="cart-qty-counter">
                <button 
                  className="qty-btn" 
                  onClick={() => setEditingCartItem({ ...editingCartItem, qty: Math.max(1, editingCartItem.qty - 1) })}
                >-</button>
                <span className="qty-val px-3">{editingCartItem.qty}</span>
                <button 
                  className="qty-btn" 
                  onClick={() => setEditingCartItem({ ...editingCartItem, qty: editingCartItem.qty + 1 })}
                >+</button>
              </div>

              <button className="btn-update-cart-item ms-auto" onClick={handleSaveEditModal}>
                <i className="ri-shopping-cart-line me-1"></i> Update Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Alert Message for Cart Addition */}
      {toastMessage && (
        <div className="custom-toast-notification">
          <i className="ri-checkbox-circle-fill text-success fs-5 me-2"></i>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumb Header */}
      <div className="multikart-breadcrumb-header">
        <div className="container">
          <h2>Gym Coords Set</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center text-uppercase">
              <li className="breadcrumb-item"><a href="#" className="text-secondary text-decoration-none">HOME</a></li>
              <li className="breadcrumb-item"><a href="#" className="text-secondary text-decoration-none">PRODUCT</a></li>
              <li className="breadcrumb-item active text-dark" aria-current="page">GYM COORDS SET</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Section: 3 Columns */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            
            {/* Column 1 (Gallery): col-lg-4 */}
            <div className="col-lg-4">
              <div className="position-relative bg-light rounded overflow-hidden text-center mb-3">
                <img 
                  src={activeMainImage} 
                  alt="Gym Coords Set" 
                  className="img-fluid" 
                  style={{ width: '100%', height: '420px', objectFit: 'cover' }} 
                />
                <button 
                  className="btn btn-light rounded-circle position-absolute top-50 start-0 translate-middle-y ms-2 shadow-sm" 
                  style={{ width: '32px', height: '32px', padding: 0 }}
                  onClick={handlePrevImage}
                  title="Previous Image"
                >
                  <i className="ri-arrow-left-s-line fs-5"></i>
                </button>
                <button 
                  className="btn btn-light rounded-circle position-absolute top-50 end-0 translate-middle-y me-2 shadow-sm" 
                  style={{ width: '32px', height: '32px', padding: 0 }}
                  onClick={handleNextImage}
                  title="Next Image"
                >
                  <i className="ri-arrow-right-s-line fs-5"></i>
                </button>
              </div>

              {/* 3 Thumbnails Carousel */}
              <div className="row g-2">
                {productImages[selectedColor as keyof typeof productImages].thumbs.map((thumbUrl, idx) => (
                  <div className="col-4" key={idx}>
                    <div 
                      className={`border p-1 bg-white cursor-pointer ${activeMainImage === thumbUrl ? 'border-danger border-2' : ''}`}
                      onClick={() => setActiveMainImage(thumbUrl)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img src={thumbUrl} alt="Thumbnail" className="w-100" style={{ height: '90px', objectFit: 'cover' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2 (Product Info & Accordions): col-lg-4 */}
            <div className="col-lg-4">
              <p className="text-secondary fw-semibold fs-7 mb-2">
                <span className="text-danger me-1">^</span> Selling fast! 4 people have this in their carts.
              </p>
              <h2 className="fw-bold text-dark h3 mb-2">Gym Coords Set (Brown)</h2>

              {/* Rating */}
              <div className="d-flex align-items-center mb-3">
                <div className="text-warning me-2 fs-6">
                  <i className="bi bi-star-fill me-1"></i>
                  <i className="bi bi-star-fill me-1"></i>
                  <i className="bi bi-star-fill me-1"></i>
                  <i className="bi bi-star-fill me-1"></i>
                  <i className="bi bi-star-half me-1"></i>
                </div>
                <a href="#" className="text-danger fs-7 text-decoration-underline">20 Reviews</a>
              </div>

              {/* Price */}
              <div className="d-flex align-items-baseline gap-2 mb-1">
                <span className="text-secondary fs-6 fw-bold">MRP:</span>
                <span className="h3 fw-bold text-danger mb-0">$15.00</span>
              </div>
              <p className="text-muted fs-7 mb-4">Inclusive all the text</p>

              <div className="d-flex gap-4 border-top border-bottom py-3 mb-4 fs-7 text-secondary">
                <a href="#" className="text-secondary text-decoration-none"><i className="bi bi-truck me-1"></i> Delivery & Return</a>
                <a href="#" className="text-secondary text-decoration-none"><i className="bi bi-question-circle me-1"></i> Ask a Question</a>
              </div>

              {/* Accordions */}
              <div className="accordion multikart-accordion" id="multikartAccordion">
                {/* Product Description */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${activeAccordion === 'desc' ? '' : 'collapsed'}`} 
                      onClick={() => setActiveAccordion(activeAccordion === 'desc' ? null : 'desc')}
                    >
                      Product Description
                    </button>
                  </h2>
                  <div className={`accordion-collapse collapse ${activeAccordion === 'desc' ? 'show' : ''}`}>
                    <div className="accordion-body fs-7 text-secondary">
                      &quot;Gym Coords Set&quot; offers a complete workout ensemble for the modern fitness enthusiast. 
                      This coordinated set includes everything needed for a stylish and functional gym session, 
                      from moisture-wicking tops to supportive leggings, ensuring both comfort and performance during workouts.
                    </div>
                  </div>
                </div>

                {/* Information */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button 
                      className={`accordion-button ${activeAccordion === 'info' ? '' : 'collapsed'}`}
                      onClick={() => setActiveAccordion(activeAccordion === 'info' ? null : 'info')}
                    >
                      Information
                    </button>
                  </h2>
                  <div className={`accordion-collapse collapse ${activeAccordion === 'info' ? 'show' : ''}`}>
                    <div className="accordion-body info-accordion-box">
                      
                      {/* Product Info Section */}
                      <h5 className="sub-title">Product Info</h5>
                      <ul className="product-info-grid">
                        <li>SKU: SP18 (COPY)</li>
                        <li>Unit: 1 Item</li>
                        <li>Weight: 150 Gms</li>
                        <li>Stock Status: In stock</li>
                        <li>Quantity: 40 Items Left</li>
                      </ul>

                      {/* Delivery Details Section */}
                      <h5 className="sub-title">Delivery Details</h5>
                      <ul className="delivery-details-list">
                        <li>
                          <i className="bi bi-truck text-secondary fs-6"></i> 
                          Your order is likely to reach you within 7 days.
                        </li>
                        <li>
                          <i className="bi bi-arrow-left-right text-secondary fs-6"></i> 
                          Hassle free returns within 7 Days.
                        </li>
                      </ul>

                      {/* Guaranteed Safe Checkout */}
                      <div className="dashed-border-box">
                        <h5 className="sub-title">Guaranteed Safe Checkout</h5>
                        <img src="/images/product/payments.png" alt="Payments" className="img-fluid mt-2" />
                      </div>

                      {/* Secure Checkout */}
                      <div className="dashed-border-box mb-0">
                        <h5 className="sub-title">Secure Checkout</h5>
                        <img src="/images/product/secure_payments.png" alt="Secure Checkout" className="img-fluid mt-2" />
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3 (Right Form Box): col-lg-4 */}
            <div className="col-lg-4">
              <div className="product-right-box">
                <h6 className="fw-bold text-dark mb-3">Colour:</h6>
                
                <div className="d-flex justify-content-center gap-2 mb-4">
                  <div 
                    className={`color-thumb-box ${selectedColor === 'brown' ? 'active' : ''}`}
                    onClick={() => handleColorChange('brown')}
                  >
                    <img src={productImages.brown.thumbs[0]} alt="Brown" className="w-100 h-100 object-fit-cover" />
                  </div>
                  <div 
                    className={`color-thumb-box ${selectedColor === 'blue' ? 'active' : ''}`}
                    onClick={() => handleColorChange('blue')}
                  >
                    <img src={productImages.blue.thumbs[0]} alt="Blue" className="w-100 h-100 object-fit-cover" />
                  </div>
                  <div 
                    className={`color-thumb-box ${selectedColor === 'green' ? 'active' : ''}`}
                    onClick={() => handleColorChange('green')}
                  >
                    <img src={productImages.green.thumbs[0]} alt="Green" className="w-100 h-100 object-fit-cover" />
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="d-flex justify-content-center align-items-center mb-4">
                  <button className="btn btn-light border px-3" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <i className="bi bi-chevron-left"></i>
                  </button>
                  <input type="text" className="form-control text-center border-top border-bottom border-start-0 border-end-0 rounded-0" value={quantity} readOnly style={{ width: '45px', height: '38px' }} />
                  <button className="btn btn-light border px-3" onClick={() => setQuantity(quantity + 1)}>
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </div>

                {/* Action Buttons Side by Side */}
                <div className="d-flex gap-2 mb-4">
                  <button className="btn btn-multikart-disabled flex-fill">Out Of Stock</button>
                  <button className="btn btn-multikart-peach flex-fill">Buy Now</button>
                </div>

                <p className="text-secondary fs-7 mb-2">Please Hurry Only 10 Left In Stock</p>
                <div className="progress mb-4" style={{ height: '6px' }}>
                  <div className="progress-bar bg-success" role="progressbar" style={{ width: '90%' }}></div>
                </div>

                <div className="d-flex justify-content-center gap-3 fs-7 text-secondary fw-semibold">
                  <a href="#" className="text-secondary text-decoration-none"><i className="bi bi-heart me-1"></i> Add To Wishlist</a>
                  <a href="#" className="text-secondary text-decoration-none"><i className="bi bi-arrow-repeat me-1"></i> Add To Compare</a>
                  <a href="#" className="text-secondary text-decoration-none"><i className="bi bi-share me-1"></i> Share</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Tabs Section (Matching User Screenshots 1, 2 & 3 100%) */}
      <section className="py-4 bg-white border-top">
        <div className="container multikart-tabs-container">
          <div className="tabs-header-wrapper">
            <ul className="nav nav-tabs border-0">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'review' ? 'active' : ''}`}
                  onClick={() => setActiveTab('review')}
                >
                  Review
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'qa' ? 'active' : ''}`}
                  onClick={() => setActiveTab('qa')}
                >
                  Q & A
                </button>
              </li>
            </ul>
          </div>

          <div className="bg-white p-4 p-md-5 tabs-content-box">
            {/* Tab 1: Description (Matches Screenshot 1) */}
            {activeTab === 'description' && (
              <div className="tab-description-content">
                <p className="tab-desc-lead mb-4">
                  The Model is wearing a white blouse from our stylist&apos;s collection, see the image for a mock-up of what the actual blouse would look like.it has text written on it in a black cursive language which looks great on a white color.
                </p>

                <h6 className="tab-section-heading">Fabric:</h6>
                <p className="tab-section-text mb-4">
                  Art silk is manufactured by synthetic fibres like rayon. It&apos;s light in weight and is soft on the skin for comfort in summers.Art silk is manufactured by synthetic fibres like rayon. It&apos;s light in weight and is soft on the skin for comfort in summers.
                </p>

                <h6 className="tab-section-heading">Size & Fit:</h6>
                <p className="tab-section-text mb-4">The model (height 5&apos;8&quot;) is wearing a size S</p>

                <h6 className="tab-section-heading">Material & Care:</h6>
                <p className="tab-section-text mb-1">Top fabric: pure cotton</p>
                <p className="tab-section-text mb-1">Bottom fabric: pure cotton</p>
                <p className="tab-section-text mb-0">Hand-wash</p>
              </div>
            )}

            {/* Tab 2: Review (Matches Screenshot 2) */}
            {activeTab === 'review' && (
              <div className="tab-review-content">
                <div className="row g-4">
                  {/* Left Column: Overall Rating & Rating Bars */}
                  <div className="col-12 col-lg-5 pe-lg-4 border-end-lg">
                    <div className="rating-summary-header mb-3">
                      <h2 className="overall-score-number">4.00</h2>
                      <div className="stars-box ms-3">
                        <div className="text-warning fs-5">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-line text-muted"></i>
                        </div>
                        <span className="based-ratings-count">Based on 25 Rating</span>
                      </div>
                    </div>

                    <div className="review-product-box mt-4">
                      <h6 className="review-box-title">Review this product</h6>
                      <p className="review-box-sub">Let other customers know what you think</p>

                      <div className="rating-bars-list">
                        <div className="rating-bar-row">
                          <span className="star-label">5 <i className="ri-star-fill fs-8"></i></span>
                          <div className="progress rating-progress-bar">
                            <div className="progress-bar bg-success" style={{ width: '85%' }}></div>
                          </div>
                          <span className="bar-count-num">9</span>
                        </div>

                        <div className="rating-bar-row">
                          <span className="star-label">4 <i className="ri-star-fill fs-8"></i></span>
                          <div className="progress rating-progress-bar">
                            <div className="progress-bar bg-success" style={{ width: '65%' }}></div>
                          </div>
                          <span className="bar-count-num">7</span>
                        </div>

                        <div className="rating-bar-row">
                          <span className="star-label">3 <i className="ri-star-fill fs-8"></i></span>
                          <div className="progress rating-progress-bar">
                            <div className="progress-bar bg-success" style={{ width: '45%' }}></div>
                          </div>
                          <span className="bar-count-num">5</span>
                        </div>

                        <div className="rating-bar-row">
                          <span className="star-label">2 <i className="ri-star-fill fs-8"></i></span>
                          <div className="progress rating-progress-bar">
                            <div className="progress-bar bg-warning" style={{ width: '25%' }}></div>
                          </div>
                          <span className="bar-count-num">3</span>
                        </div>

                        <div className="rating-bar-row">
                          <span className="star-label">1 <i className="ri-star-fill fs-8"></i></span>
                          <div className="progress rating-progress-bar">
                            <div className="progress-bar bg-danger" style={{ width: '10%' }}></div>
                          </div>
                          <span className="bar-count-num">1</span>
                        </div>
                      </div>

                      <button className="btn-write-review-orange w-100 mt-4">
                        Write Review
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Customer Reviews Cards */}
                  <div className="col-12 col-lg-7 ps-lg-4">
                    <div className="reviews-cards-stack">
                      
                      {/* Review Card 1 */}
                      <div className="customer-review-card">
                        <div className="avatar-square">J</div>
                        <div className="review-card-body">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="reviewer-name mb-0">John Due <span className="review-date ms-2">10 Aug 2024 11:05:AM</span></h6>
                            <div className="text-warning fs-7">
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-line text-muted"></i>
                            </div>
                          </div>
                          <p className="review-text-content mb-0">
                            &quot;Wow! This fashion product exceeded all my expectations! From the moment I opened the package, I could tell it was something special. The quality of the materials is outstanding.&quot;
                          </p>
                        </div>
                      </div>

                      {/* Review Card 2 */}
                      <div className="customer-review-card">
                        <div className="avatar-square">R</div>
                        <div className="review-card-body">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="reviewer-name mb-0">Rhoda Mayer <span className="review-date ms-2">10 Aug 2024 11:05:AM</span></h6>
                            <div className="text-warning fs-7">
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                            </div>
                          </div>
                          <p className="review-text-content mb-0">
                            &quot;Nice the attention to detail in the craftsmanship is truly impressive. Not only does it look fabulous, but it feels incredibly comfortable too. I&apos;ve received so many compliments whenever I wear it!&quot;
                          </p>
                        </div>
                      </div>

                      {/* Review Card 3 */}
                      <div className="customer-review-card">
                        <div className="avatar-square">J</div>
                        <div className="review-card-body">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="reviewer-name mb-0">Jack Deo <span className="review-date ms-2">10 Aug 2024 11:05:AM</span></h6>
                            <div className="text-warning fs-7">
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-fill"></i>
                              <i className="ri-star-line text-muted"></i>
                            </div>
                          </div>
                          <p className="review-text-content mb-0">
                            &quot;The product boasts impressive craftsmanship, meticulous attention to detail, and great value for money.&quot;
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Q & A (Matches Screenshot 3) */}
            {activeTab === 'qa' && (
              <div className="tab-qa-content">
                <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                  <h6 className="qa-main-title mb-0">Have Doubts Regarding This Product ?</h6>
                  <button className="btn-post-question-light">
                    Post Your Question
                  </button>
                </div>

                <div className="qa-questions-list">
                  {/* Item Q1 */}
                  <div className="qa-item-row">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <span className="badge-q-square">Q1</span>
                        <h6 className="qa-question-text mb-0">Does the dress offer any UV protection?</h6>
                      </div>
                      <div className="d-flex gap-3 text-muted fs-7">
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-up-fill fs-6 text-secondary"></i> 0</span>
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-down-fill fs-6 text-secondary"></i> 0</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-2 ps-2 ms-4">
                      <span className="badge-a-square">A1</span>
                      <p className="qa-answer-text mb-0">Yes, the dress offers UV protection. It blocks harmful UV rays, providing an additional layer of sun safety.</p>
                    </div>
                  </div>

                  {/* Item Q2 */}
                  <div className="qa-item-row">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <span className="badge-q-square">Q2</span>
                        <h6 className="qa-question-text mb-0">Are there any pockets, and if so, how many and where are they located?</h6>
                      </div>
                      <div className="d-flex gap-3 text-muted fs-7">
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-up-fill fs-6 text-secondary"></i> 0</span>
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-down-fill fs-6 text-secondary"></i> 0</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-2 ps-2 ms-4">
                      <span className="badge-a-square">A2</span>
                      <p className="qa-answer-text mb-0">Yes, there are pockets. There are two pockets, one on each side of the garment.</p>
                    </div>
                  </div>

                  {/* Item Q3 */}
                  <div className="qa-item-row">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <span className="badge-q-square">Q3</span>
                        <h6 className="qa-question-text mb-0">Is the fabric breathable and quick-drying?</h6>
                      </div>
                      <div className="d-flex gap-3 text-muted fs-7">
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-up-fill fs-6 text-secondary"></i> 0</span>
                        <span className="cursor-pointer d-flex align-items-center gap-1"><i className="ri-thumb-down-fill fs-6 text-secondary"></i> 0</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-start gap-2 ps-2 ms-4">
                      <span className="badge-a-square">A3</span>
                      <p className="qa-answer-text mb-0">Yes, the fabric is breathable, allowing for excellent airflow. Additionally, it is quick-drying, ensuring comfort during and after activities.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Products Grid (Matching Screenshots 1, 2 & 3 100%) */}
      <section className="py-5 bg-white">
        <div className="container">
          <h3 className="fw-bold mb-4 text-dark font-serif" style={{ fontFamily: 'Georgia, serif', fontSize: '24px' }}>Related Products</h3>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
            {relatedProducts.map((product) => (
              <div className="col" key={product.id}>
                <div 
                  className="related-product-card style-pointer"
                  onClick={() => handleAddToCart(product.name, product.rawPrice, product.image)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="related-img-wrapper">
                    <img src={product.image} className="related-product-img" alt={product.name} />
                    
                    <span className="related-star-badge">
                      <i className="ri-star-fill text-warning me-1"></i>{product.rating}
                    </span>

                    {/* Vertical Sliding Hover Action Icons on Right Side (Matching Screenshot 2) */}
                    <div className="related-hover-actions">
                      <button className="related-action-btn" title="Add to Cart" onClick={(e) => { e.stopPropagation(); handleAddToCart(product.name, product.rawPrice, product.image); }}>
                        <i className="ri-shopping-cart-line"></i>
                      </button>
                      <button className="related-action-btn" title="Add to Wishlist" onClick={(e) => e.stopPropagation()}>
                        <i className="ri-heart-line"></i>
                      </button>
                      <button className="related-action-btn" title="Quick View" onClick={(e) => e.stopPropagation()}>
                        <i className="ri-eye-line"></i>
                      </button>
                      <button className="related-action-btn" title="Compare" onClick={(e) => e.stopPropagation()}>
                        <i className="ri-refresh-line"></i>
                      </button>
                    </div>
                  </div>

                  <div className="related-card-info pt-3">
                    <h6 className="related-p-name">{product.name}</h6>
                    <p className="related-p-cat">{product.category}</p>

                    <div className="d-flex align-items-baseline gap-2 mb-2">
                      <span className="related-p-price">{product.price}</span>
                      {product.originalPrice && <span className="related-p-old">{product.originalPrice}</span>}
                      {product.discount && <span className="related-p-discount">{product.discount}</span>}
                    </div>

                    {/* Infinite Scrolling Ticker/Marquee Offer Ribbon (Matching Screenshot 3) */}
                    <div className="offer-marquee-container">
                      <div className="offer-marquee-track">
                        <span className="offer-item"><i className="ri-price-tag-3-fill me-1 text-peach"></i> Limited Time Offer: 5% off</span>
                        <span className="offer-item"><i className="ri-price-tag-3-fill me-1 text-peach"></i> Limited Time Offer: 5% off</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Purchase Toast Popup (Matching User Screenshot 100%) */}
      {isLiveToastVisible && (
        <div className="live-purchase-toast-box">
          <button className="toast-close-btn" onClick={handleCloseLiveToast} title="Close">
            <i className="ri-close-line"></i>
          </button>

          <div className="d-flex align-items-center gap-3">
            <img src="/images/sm.jpg" alt="Floral Dress" className="toast-product-img" />
            <div className="toast-content">
              <h6 className="toast-title mb-1">Some recently purchase this item</h6>
              <p className="toast-product-name mb-1">Floral Dress</p>
              <span className="toast-time">50 minutes ago</span>
            </div>
          </div>
        </div>
      )}

      {/* Professional Dark Multikart Footer (Matching User Screenshot 100%) */}
      <footer className="footer-dark text-white pt-5 pb-4 mt-auto">
        <div className="container pb-4">
          <div className="row g-4">
            {/* Column 1: Brand & Contact Info */}
            <div className="col-12 col-md-6 col-lg-3">
              <div className="d-flex align-items-center gap-2 mb-3">
                <img src="/images/logo-white.png" alt="Multikart" className="footer-logo-img" />
              </div>
              <p className="footer-desc mb-4">
                Discover the latest trends and enjoy seamless shopping with our exclusive collections.
              </p>
              <ul className="footer-contact-list">
                <li><i className="ri-map-pin-line me-2 text-peach"></i> Multikart Demo Store, Demo Store India 345-659</li>
                <li><i className="ri-phone-line me-2 text-peach"></i> Call Us: 123-456-7898</li>
                <li><i className="ri-mail-line me-2 text-peach"></i> Email Us: Support@Multikart.Com</li>
              </ul>
            </div>

            {/* Column 2: Categories */}
            <div className="col-6 col-md-3 col-lg-2">
              <h5 className="footer-column-title">CATEGORIES</h5>
              <ul className="footer-links-list">
                <li><a href="#">Baby Essentials</a></li>
                <li><a href="#">Bag Emporium</a></li>
                <li><a href="#">Books</a></li>
                <li><a href="#">Christmas</a></li>
                <li><a href="#">Classic Furnishings</a></li>
                <li><a href="#">Crystal Clarity Optics</a></li>
              </ul>
            </div>

            {/* Column 3: Useful Links */}
            <div className="col-6 col-md-3 col-lg-2">
              <h5 className="footer-column-title">USEFUL LINKS</h5>
              <ul className="footer-links-list">
                <li><a href="#">Home</a></li>
                <li><a href="#">Collections</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Blogs</a></li>
                <li><a href="#">Offers</a></li>
                <li><a href="#">Search</a></li>
              </ul>
            </div>

            {/* Column 4: Help Center */}
            <div className="col-6 col-md-3 col-lg-2">
              <h5 className="footer-column-title">HELP CENTER</h5>
              <ul className="footer-links-list">
                <li><a href="#">My Account</a></li>
                <li><a href="#">My Orders</a></li>
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Wishlist</a></li>
                <li><a href="#">Faq's</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            {/* Column 5: Newsletter & Social Links */}
            <div className="col-12 col-md-6 col-lg-3">
              <h5 className="footer-column-title">FOLLOW US</h5>
              <p className="footer-desc mb-3">
                Never Miss Anything From Store By Signing Up To Our Newsletter.
              </p>
              
              <div className="newsletter-form-box mb-4">
                <input 
                  type="email" 
                  className="form-control newsletter-input mb-2" 
                  placeholder="Enter Email Address" 
                />
                <button className="btn-subscribe-peach w-100">Subscribe</button>
              </div>

              <div className="footer-social-icons">
                <a href="#" className="social-icon-box"><i className="ri-facebook-fill"></i></a>
                <a href="#" className="social-icon-box"><i className="ri-twitter-fill"></i></a>
                <a href="#" className="social-icon-box"><i className="ri-instagram-line"></i></a>
                <a href="#" className="social-icon-box"><i className="ri-pinterest-fill"></i></a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Fixed Bottom Sticky Bar matching User Screenshot 100% */}
      {isStickyBarVisible && !isSearchOpen && (
        <div className="fixed-bottom-sticky-bar d-none d-md-block">
          <div className="container d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              <img src="/images/product/17.jpg" alt="Gym Coords Set" className="sticky-prod-thumb" />
              <div>
                <h6 className="sticky-prod-title mb-0">Gym Coords Set</h6>
                <div className="d-flex align-items-center gap-2">
                  <span className="sticky-price-main">$32.96</span>
                  <span className="sticky-price-old">$459.00</span>
                  <span className="sticky-price-discount">55% off</span>
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <span className="sticky-variant-label">Variants:</span>
                <select className="form-select form-select-sm sticky-select">
                  <option value="Color">Color</option>
                  <option value="Brown">Brown</option>
                  <option value="Blue">Blue</option>
                  <option value="Green">Green</option>
                </select>
                <select className="form-select form-select-sm sticky-select">
                  <option value="Size">Size</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                </select>
              </div>

              <button className="btn-buy-discount-orange">
                Buy @ 30% OFF
              </button>

              {/* Close X Button to hide sticky bar */}
              <button 
                className="sticky-bar-close-btn" 
                onClick={() => setIsStickyBarVisible(false)}
                title="Dismiss Bar"
              >
                <i className="ri-close-line"></i>
              </button>

              {/* Back to Top Arrow */}
              <button className="btn-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <i className="ri-arrow-up-s-line"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

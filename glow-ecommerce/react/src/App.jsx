import './App.css'
function App() {

  return (
    <div className="app">

      {/*Navbar*/}
      <nav className="navbar">
        <div className="nav-logo">💡</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Analytics</li>
          <li>Orders</li>
          <li>History</li>
        </ul>
        <div className="nav-cart">🛒</div>
      </nav>

      {/*HERO*/}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-tagline">Light designed <strong>to shape space</strong></p>
          <h1 className="hero-title">Aura Light</h1>
          <p className="hero-sub">Transform your space with a touch of colorful glow </p>
          <button className="hero-btn">View Collection →</button>

        </div>
        <div className="hero-image">
          <img src="main-image.jpg" alt="Featured light" />
        </div>
      </section>


      {/*Products*/}
      <section className="products">
        <h2 className="products-title">Collections</h2>

        <div className="products-grid">

          <div className="product-card">
            <img src="/neon-light.jpg" alt="Neon light" className="product-img" />
            <h3>Neon Light</h3>
            <p>Bold glow for modern spaces</p>
            <span>₵130</span>
          </div>

          <div className="product-card">
            <img src="/Strip-led.jpg" alt="Strip LED" className="product-img" />
            <h3>Strip LED</h3>
            <p>Flexible ambience anywhere</p>
            <span>₵60</span>
          </div>

          <div className="product-card">
            <img src="/butterfly-light.jpg" alt="Butterfly light" className="product-img" />
            <h3>Butterfly Light</h3>
            <p>Delicate, warm, enchanting</p>
            <span>₵60</span>
          </div>

        </div>
      </section>
    </div>
  )
}
export default App;
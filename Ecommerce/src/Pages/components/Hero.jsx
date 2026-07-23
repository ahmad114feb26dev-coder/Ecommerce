function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <span className="offer">🔥 Big Sale 50% OFF</span>

        <h1>
          Shopping &
          <br />
          Department
          <br />
          Store
        </h1>

        <p>
          Discover thousands of quality products at affordable prices.
          Shop electronics, fashion, beauty, home essentials and much more.
        </p>

        <button className="shop-btn">
          Shop Now
        </button>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
          alt="Shopping"
        />

      </div>

    </section>
  );
}

export default Hero;
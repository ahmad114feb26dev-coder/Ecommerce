function Newsletter() {
  return (
    <section className="newsletter">

      <div className="newsletter-content">

        <h2>Subscribe To Our Newsletter</h2>

        <p>
          Get updates about our latest products, special offers and discounts.
        </p>

        <div className="newsletter-form">

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
}

export default Newsletter;
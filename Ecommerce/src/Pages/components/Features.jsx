function Features() {
  const features = [
    {
      icon: "🚚",
      title: "Free Delivery",
      description: "Free delivery on orders above Rs. 3000",
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      description: "100% secure online payment methods",
    },
    {
      icon: "↩️",
      title: "Easy Returns",
      description: "7 days easy return policy",
    },
    {
      icon: "📞",
      title: "24/7 Support",
      description: "Customer support available anytime",
    },
  ];

  return (
    <section className="features">

      <h2>Why Choose Us</h2>

      <div className="feature-container">

        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;
import "./Testimonials.css";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Amazing shopping experience! Fast delivery and great quality products.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 2,
      name: "Priya Singh",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "I love SkyMart. The prices are affordable and customer service is excellent.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      id: 3,
      name: "Amit Verma",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
      review:
        "Best online shopping website. Highly recommended to everyone!",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>

      <div className="testimonial-grid">
        {reviews.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="rating">{item.rating}</p>

            <p>{item.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
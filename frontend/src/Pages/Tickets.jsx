import { useState } from "react";

function Tickets() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    quantity: 1,
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/buy-ticket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          quantity: Number(formData.quantity),
        }),
      });

      const data = await response.json();

      if (data.status === "Success") {
        setMessage(`Success! Your total is $${data.order.total}.`);

        setFormData({
          name: "",
          email: "",
          quantity: 1,
        });
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Make sure the backend server is running.");
    }
  }

  return (
    <div className="tickets-page">
      <section className="tickets-hero">
        <div className="tickets-hero-overlay"></div>
        <div className="tickets-hero-content">
          <p className="tickets-small-text">Get your tickets</p>
          <h1>TICKETING</h1>
          <p className="tickets-intro">
            Support Boxing for Justice by joining us for a special fundraising event.
            Every ticket helps support our mission of empowering youth through boxing,
            mentorship, and education.
          </p>
        </div>
      </section>

      <section className="event-section">
        <div className="event-card">
          <p className="event-label">Featured Event</p>
          <h2>Boxing for Justice X In-N-Out Fundraiser</h2>

          <div className="event-details">
            <div className="event-detail-box">
              <h3>Date</h3>
              <p>April 25</p>
            </div>

            <div className="event-detail-box">
              <h3>Location</h3>
              <p>Cal Poly Pomona</p>
            </div>

            <div className="event-detail-box">
              <h3>Price</h3>
              <p>$20</p>
            </div>
          </div>

          <p className="event-description">
            Join us for the Boxing for Justice X In-N-Out Fundraiser at Cal Poly
            Pomona. This event brings the community together to support youth
            empowerment, resilience, and leadership through trauma-informed boxing
            and mentorship.
          </p>

          <form onSubmit={handleSubmit} className="ticket-form">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="number"
              name="quantity"
              min="1"
              placeholder="Number of tickets"
              value={formData.quantity}
              onChange={handleChange}
            />

            <button type="submit" className="ticket-button">
              BUY TICKETS
            </button>
          </form>

          {message && <p className="ticket-message">{message}</p>}
        </div>
      </section>
    </div>
  );
}

export default Tickets;
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import "./Contact.css";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.send(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      form,
      "YOUR_PUBLIC_KEY"
    )
    .then(() => {
      toast.success("Your message has been sent successfully ✨");
      setForm({ name: "", email: "", message: "" });
    })
    .catch(() => {
      toast.error("Something went wrong, please try again ❌");
    })
    .finally(() => setLoading(false));
  };

  return (
    <section id="contact" className="contact-section">

      <Toaster position="top-right" />

      <div className="container">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact Luxury Watches Boutique ✨
        </motion.h2>

        <div className="contact-wrapper">

          {/* FORM */}
          <motion.form
            className="contact-form glass"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Tell us what you’re looking for (model, collection, inquiry...)"
              value={form.message}
              onChange={handleChange}
              required
              rows="5"
            />

            <button disabled={loading}>
              {loading ? "Sending..." : "Send Inquiry"}
            </button>

          </motion.form>

          {/* INFO */}
          <motion.div
            className="contact-info glass"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h3>Luxury Timepieces Experience</h3>

            <p>
              Discover timeless elegance and precision-crafted watches.
              Our team is here to assist you with premium collections, orders, and inquiries.
            </p>

            <div className="info-box">
              <span>Email</span>
              <p>support@luxurywatches.com</p>
            </div>

            <div className="info-box">
              <span>Location</span>
              <p>Cairo, Egypt 🇪🇬</p>
            </div>

            <div className="social">

              <a href="#" target="_blank" rel="noreferrer">Instagram</a>

              <a href="#" target="_blank" rel="noreferrer">WhatsApp</a>

              <a href="#" target="_blank" rel="noreferrer">Facebook</a>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
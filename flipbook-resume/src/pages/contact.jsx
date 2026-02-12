import { useState } from "react";
import emailjs from "@emailjs/browser";
import BookNavigation from "../components/bookNavigation";

function Contact({ currentPage, bookRef, totalPages }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    emailjs.send(
      "YOUR_SERVICE_ID",     // replace
      "YOUR_TEMPLATE_ID",    // replace
      formData,
      "YOUR_PUBLIC_KEY"      // replace
    )
      .then(() => {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => {
          setSuccess(false);
        }, 3000);
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message");
      });
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        backgroundColor: "#1e1e2f",
        padding: "40px",
        boxSizing: "border-box",
        color: "white"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Get In Touch
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "400px",
          margin: "0 auto"
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Send Message
        </button>
      </form>

      {/* Professional Success Popup */}
      {success && (
        <div style={popupStyle}>
          Message Sent Successfully!
        </div>
      )}

      {/* Page Number */}
      <div
        style={{
          position: "absolute",
          bottom: "15px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "14px",
          opacity: 0.8,
          letterSpacing: "1px"
        }}
      >
        {currentPage + 0}
      </div>
      <BookNavigation bookRef={bookRef} />

    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "none",
  outline: "none",
  fontSize: "14px"
};

const buttonStyle = {
  padding: "10px",
  backgroundColor: "#ff9500",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "14px"
};

const popupStyle = {
  position: "absolute",
  top: "20px",
  right: "20px",
  backgroundColor: "#28a745",
  padding: "10px 20px",
  borderRadius: "5px",
  fontSize: "14px"
};

export default Contact;

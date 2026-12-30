import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Web Development",
    message: "",
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setResult("");

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setResult("Configuration error. Please try again later.");
      console.error("Web3Forms access key is missing.");
      setLoading(false);
      return;
    }

    const formData = new FormData();

    formData.append("access_key", accessKey);
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    formData.append("service", form.service);
    formData.append("message", form.message);
    formData.append("subject", `Project enquiry from ${form.name}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Your enquiry has been sent successfully!");

        setForm({
          name: "",
          email: "",
          phone: "",
          service: "Web Development",
          message: "",
        });
      } else {
        console.error("Web3Forms error:", data);
        setResult(
          data.message || "Unable to send your enquiry. Please try again.",
        );
      }
    } catch (error) {
      console.error("Submission error:", error);
      setResult(
        "Network error. Please check your internet connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={updateField}
          placeholder="Enter your name"
          required
        />
      </label>

      <label>
        Email address
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={updateField}
          placeholder="you@example.com"
          required
        />
      </label>

      <label>
        Phone number (Optional)
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={updateField}
          placeholder="Enter your phone number"
        />
      </label>

      <label>
        Service you're interested in
        <select name="service" value={form.service} onChange={updateField}>
          <option>Web Development</option>
          <option>AI & Automation</option>
          <option>Data Analytics</option>
          <option>Digital Marketing</option>
          <option>UI/UX Design</option>
          <option>Something else</option>
        </select>
      </label>

      <label>
        Tell us about your project
        <textarea
          name="message"
          value={form.message}
          onChange={updateField}
          placeholder="A little about what you have in mind..."
          rows="5"
          required
        />
      </label>

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send enquiry ↗"}
      </button>

      {result && (
        <p role="status" aria-live="polite">
          {result}
        </p>
      )}
    </form>
  );
}

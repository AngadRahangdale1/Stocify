import { useState } from "react";
import API from "../api/axios";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSent(false);
    setError("");
    setSending(true);

    try {
      await API.post("/queries", formData);
      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Failed to submit query");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="ui-panel card-3d p-7">
        <h1 className="text-3xl font-bold text-white">Contact Us</h1>
        <p className="mt-2 text-sm text-neutral-300">We usually respond within 24 hours.</p>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <article className="ui-panel card-3d p-5 lg:col-span-1">
          <h2 className="text-lg font-semibold text-white">Support</h2>
          <p className="mt-3 text-sm text-neutral-300">Email: support@stockdashboard.com</p>
          <p className="mt-1 text-sm text-neutral-300">Phone: +91 90000 12345</p>
          <p className="mt-1 text-sm text-neutral-300">Hours: Mon - Fri, 9:00 AM to 6:00 PM</p>
        </article>

        <form onSubmit={handleSubmit} className="ui-panel card-3d space-y-4 p-5 lg:col-span-2">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email"
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />
          <input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            rows={5}
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />

          <button
            type="submit"
            disabled={sending}
			className="rounded-lg border border-blue-500 bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
          >
            {sending ? "Submitting..." : "Send Message"}
          </button>

          {error && <p className="text-sm text-red-300">{error}</p>}

          {sent && (
            <p className="text-sm text-neutral-300">
              Thanks for contacting us. Your message has been received.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}

export default Contact;

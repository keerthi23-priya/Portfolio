import React, { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({ name: "", message: "" });
  const [sending, setSending] = useState(false);

  const sendMsg = () => {
    if (!form.name.trim() || !form.message.trim()) {
      toast.error("Both name and message are required");
      return;
    }

    setSending(true);

    // frontend-only fake async
    setTimeout(() => {
      toast.success("Message sent successfully!");
      setForm({ name: "", message: "" });
      setSending(false);
    }, 1500);
  };

  return (
    <section className="text-white my-24">
      <div className="max-w-3xl mx-auto px-6 bg-white rounded-xl py-12 text-gray-900">
        <h2 className="text-3xl font-bold mb-2">Contact</h2>
        <p className="text-gray-400 mb-8">
          Have a project or opportunity? Let’s talk.
        </p>

        {/* Name */}
        <input
          type="text"
          value={form.name}
          placeholder="Your Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="
            w-full p-3 mb-4 bg-gray-900 border border-gray-700 rounded-lg
            focus:outline-none focus:border-blue-500
          "
        />

        {/* Message */}
        <textarea
          rows="5"
          value={form.message}
          placeholder="Your Message"
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          className="
            w-full p-3 bg-gray-900 border border-gray-700 rounded-lg
            focus:outline-none focus:border-blue-500 resize-none
          "
        />

        {/* Character counter */}
        <div className="text-right text-xs text-gray-500 mt-1">
          {form.message.length}/500
        </div>

        {/* Button */}
        <button
          onClick={sendMsg}
          disabled={sending}
          className={`
            mt-6 px-8 py-3 rounded-lg font-medium transition
            ${
              sending
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-500"
            }
          `}
        >
          {sending ? "Sending..." : "Send Message"}
        </button>
      </div>
    </section>
  );
};

export default Contact;

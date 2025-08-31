import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log(formData);
    // Here, you could send the data to a backend or use EmailJS, etc.
    alert("Message sent!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="mt-20 px-4 md:px-16 pb-20 flex flex-col md:flex-row items-center gap-12">
      {/* Contact Form */}
      <div className="w-full md:w-1/2">
        <h1 className="text-3xl font-semibold mb-6 text-primary">Contact <span className="text-gray-700">Us</span></h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full border border-gray-300 p-3 rounded-md outline-none"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 p-3 rounded-md outline-none"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full border border-gray-300 p-3 rounded-md outline-none"
            value={formData.subject}
            onChange={handleChange}
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            className="w-full border border-gray-300 p-3 rounded-md outline-none"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button
            type="submit"
            className="bg-primary text-white px-6 py-3 rounded-md hover:bg-indigo-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;

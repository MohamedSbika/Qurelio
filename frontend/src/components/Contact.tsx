import React, { useState } from 'react';
// --- Icons for contact details and form inputs ---
const UserIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>;
const MailIcon = ({ className = "w-5 h-5" }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Have questions or ready to start your certification journey? We'd love to hear from you.
            </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="sr-only" htmlFor="name">Name</label>
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400"><UserIcon /></div>
                <input id="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
              </div>
              <div className="relative">
                <label className="sr-only" htmlFor="email">Email</label>
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400"><MailIcon /></div>
                <input id="email" type="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
              </div>
            </div>
            <div>
              <label className="sr-only" htmlFor="message">Message</label>
              <textarea id="message" rows={6} value={formData.message} onChange={handleChange} placeholder="Your Message" required className="w-full p-4 border border-gray-300 rounded-xl transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500/30 dark:text-white" />
            </div>
            <div className="text-center">
                <button type="submit" className="px-8 py-3 text-base font-bold text-blue-900 bg-cyan-400 rounded-full hover:bg-cyan-300 shadow-lg hover:shadow-cyan-400/40 transform hover:-translate-y-1 transition-all duration-300">
                  Send Message
                </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
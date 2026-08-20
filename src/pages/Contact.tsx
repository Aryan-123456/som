import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import Breadcrumb from '../components/ui/Breadcrumb';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us — Style Oriented Material</title>
        <meta
          name="description"
          content="Get in touch with Style Oriented Material. Visit our showroom, book a consultation, or reach out with any questions about our jewellery collection."
        />
        <link rel="canonical" href="https://styleorientedmaterial.com/contact" />
      </Helmet>

      <div className="bg-ivory min-h-screen">
        <div className="bg-cream/50 py-12 md:py-16">
          <div className="container-main">
            <Breadcrumb items={[{ label: 'Contact' }]} />
            <h1 className="font-heading text-h1 md:text-display font-bold text-rich-black tracking-tight">
              Get in Touch
            </h1>
            <p className="font-body text-body-lg text-rich-black/60 mt-3 max-w-xl">
              We'd love to hear from you. Whether you have a question, need styling advice, or want
              to commission a bespoke piece.
            </p>
          </div>
        </div>

        <div className="container-main py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1 space-y-8"
            >
              {[
                {
                  icon: MapPin,
                  title: 'Visit Our Showroom',
                  lines: ['142 Fifth Avenue, Suite 800', 'New York, NY 10011'],
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  lines: ['+1 (212) 555-1234', '+1 (212) 555-5678'],
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  lines: ['hello@styleorientedmaterial.com', 'support@styleorientedmaterial.com'],
                },
                {
                  icon: Clock,
                  title: 'Business Hours',
                  lines: ['Monday – Friday: 10AM – 7PM', 'Saturday: 11AM – 5PM', 'Sunday: Closed'],
                },
              ].map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-heading text-h4 font-semibold text-rich-black mb-1.5">
                        {info.title}
                      </h3>
                      {info.lines.map((line, i) => (
                        <p key={i} className="font-body text-caption text-rich-black/60">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden aspect-video bg-cream border border-warm-border/50">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80"
                  alt="Our location"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 bg-white rounded-2xl border border-warm-border/50"
                >
                  <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center">
                    <Send size={24} className="text-gold" />
                  </div>
                  <h2 className="font-heading text-h2 font-semibold text-rich-black mb-3">
                    Message Sent!
                  </h2>
                  <p className="font-body text-rich-black/60 max-w-sm mx-auto">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-warm-border/50 p-8 md:p-10"
                >
                  <h2 className="font-heading text-h3 font-semibold text-rich-black mb-8">
                    Send a Message
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block font-body text-sm font-medium text-rich-black mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-rich-black mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block font-body text-sm font-medium text-rich-black mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input-field cursor-pointer"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="order">Order Question</option>
                      <option value="bespoke">Bespoke Commission</option>
                      <option value="consultation">Book a Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="mb-8">
                    <label className="block font-body text-sm font-medium text-rich-black mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us how we can help..."
                      className="input-field resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full md:w-auto">
                    Send Message
                    <Send size={16} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;

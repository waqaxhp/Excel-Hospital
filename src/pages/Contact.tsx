import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Calendar, FileText, User } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a backend
    alert('Thank you for your message. We will get back to you soon!');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80"
            alt="Hospital"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get in touch with Excel Hospital & Laser Eye Center. We're here to answer your questions and help you with your healthcare needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-all duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-navy-900 mb-3 text-lg">Location</h3>
              <p className="text-gray-600">Hospital Address<br />City, Pakistan</p>
            </div>
            <div className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-all duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone size={32} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-navy-900 mb-3 text-lg">Phone</h3>
              <p className="text-gray-600">+92 XXX XXXXXXX<br />Emergency: 24/7</p>
            </div>
            <div className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-all duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail size={32} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-navy-900 mb-3 text-lg">Email</h3>
              <p className="text-gray-600">info@excelhospital.com<br />appointments@excelhospital.com</p>
            </div>
            <div className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-all duration-300">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock size={32} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-navy-900 mb-3 text-lg">Hours</h3>
              <p className="text-gray-600">Mon-Sat: 8AM - 8PM<br />Emergency: 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy-900 mb-4">Send Us a Message</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Have questions or need assistance? Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-navy-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-navy-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-navy-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="+92 XXX XXXXXXX"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-navy-900 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="How can we help you?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-navy-900 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none transition-all"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 rounded-xl font-semibold hover:from-teal-600 hover:to-teal-700 transition-all duration-300 shadow-soft hover:shadow-medium flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Appointment Information */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Appointment Information</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Everything you need to know about scheduling your visit
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                  <User size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Walk-in Appointments</h3>
                <p className="text-gray-400 mb-4">
                  Walk-in appointments are available for general consultations on a first-come, first-served basis. We recommend arriving early to minimize wait times.
                </p>
                <p className="text-teal-400 font-medium">
                  Walk-in hours: Monday - Saturday, 8:00 AM - 6:00 PM
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                  <Calendar size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Scheduled Appointments</h3>
                <p className="text-gray-400 mb-4">
                  For specialist consultations and specific procedures, we recommend scheduling an appointment in advance. This ensures minimal wait times and dedicated time with your doctor.
                </p>
                <p className="text-teal-400 font-medium">
                  Call us or use the contact form to schedule your appointment.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                  <Phone size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Emergency Services</h3>
                <p className="text-gray-400 mb-4">
                  Our emergency department operates 24/7 for all medical emergencies. No appointment is necessary for emergency care.
                </p>
                <p className="text-teal-400 font-medium">
                  Emergency: +92 XXX XXXXXXX (24/7)
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                  <FileText size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">What to Bring</h3>
                <ul className="text-gray-400 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-teal-400 rounded-full" />
                    Valid ID (CNIC or passport)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-teal-400 rounded-full" />
                    Previous medical records
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-teal-400 rounded-full" />
                    Current medications list
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-teal-400 rounded-full" />
                    Insurance information (if applicable)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

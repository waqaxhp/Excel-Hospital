import React from 'react';
import { Pill, Clock, Shield, Truck, CheckCircle, FileText, Beaker, Phone } from 'lucide-react';

const Pharmacy: React.FC = () => {
  const services = [
    {
      title: 'Prescription Dispensing',
      description: 'Accurate dispensing of prescription medications with proper dosage instructions.',
      icon: Pill,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Medication Counseling',
      description: 'Professional guidance on medication use, interactions, and side effects.',
      icon: FileText,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Over-the-Counter Medicines',
      description: 'Wide range of OTC medications for common health needs and minor ailments.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Special Compounding',
      description: 'Custom medication preparation for unique dosage forms and combinations.',
      icon: Beaker,
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Home Delivery',
      description: 'Convenient medication delivery service for patients who cannot visit in person.',
      icon: Truck,
      image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Medication Reminders',
      description: 'Patient education and support for medication adherence and proper usage.',
      icon: Clock,
      image: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const highlights = [
    {
      title: 'Qualified Pharmacists',
      description: 'Licensed and experienced pharmacists providing professional services.',
      icon: CheckCircle,
    },
    {
      title: 'Quality Medications',
      description: 'Only genuine and quality-assured medications from reputable manufacturers.',
      icon: Shield,
    },
    {
      title: 'Extended Hours',
      description: 'Convenient operating hours to serve patients\' medication needs.',
      icon: Clock,
    },
    {
      title: 'Insurance Acceptance',
      description: 'Acceptance of major insurance plans for prescription coverage.',
      icon: FileText,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-teal-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=2000&q=80"
            alt="Pharmacy"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Pharmacy Services
            </h1>
            <p className="text-xl text-teal-100 max-w-3xl mx-auto">
              Our in-house pharmacy provides quality medications, professional consultations, and convenient services to support your health and wellness journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Pharmacy Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Comprehensive pharmaceutical services to meet all your medication needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="bg-white rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={24} className="text-teal-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Why Choose Our Pharmacy?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Professional pharmaceutical care with patient-focused service
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div key={highlight.title} className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border border-teal-100 text-center">
                  <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{highlight.title}</h3>
                  <p className="text-gray-600 text-sm">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Important Information</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Everything you need to know about our pharmacy services
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Prescription Requirements</h3>
                    <p className="text-gray-400">Valid prescriptions from licensed physicians are required for all prescription medications. Please bring your prescription or have your doctor send it directly.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Medication Safety</h3>
                    <p className="text-gray-400">Our pharmacists are available to answer questions about your medications, including potential interactions, side effects, and proper usage. Always consult our team before starting new medications.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Refill Services</h3>
                    <p className="text-gray-400">Easy prescription refill services are available. Contact us to request refills for your ongoing medications, and we'll have them ready for pickup or delivery.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Generic Alternatives</h3>
                    <p className="text-gray-400">We offer generic medication alternatives when available, providing cost-effective options without compromising quality. Our pharmacists can discuss generic options with you.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pharmacy;

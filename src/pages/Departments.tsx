import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Heart, Users, Pill, ArrowRight, Calendar, Clock } from 'lucide-react';

const Departments: React.FC = () => {
  const departments = [
    {
      name: 'Eye & Laser Services',
      description: 'Comprehensive eye care including laser treatments, cataract surgery, and advanced ophthalmology services.',
      icon: Stethoscope,
      image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=600&q=80',
      link: '/eye-services',
    },
    {
      name: 'Gynecology',
      description: 'Complete women\'s health services including prenatal care, gynecological exams, and reproductive health.',
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
      link: '/gynecology',
    },
    {
      name: 'Infertility Specialist',
      description: 'Specialized fertility treatments and reproductive medicine with compassionate care and advanced technology.',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
      link: '/infertility',
    },
    {
      name: 'Pharmacy',
      description: 'In-house pharmacy providing quality medications, prescription services, and pharmaceutical consultations.',
      icon: Pill,
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80',
      link: '/pharmacy',
    },
  ];

  const opdServices = [
    {
      title: 'General OPD',
      description: 'Comprehensive outpatient care for general health concerns and routine check-ups.',
      icon: Stethoscope,
    },
    {
      title: 'Specialist OPD',
      description: 'Consultations with specialist doctors across all medical departments.',
      icon: Users,
    },
    {
      title: 'Emergency OPD',
      description: '24/7 emergency outpatient services for urgent medical needs.',
      icon: Clock,
    },
    {
      title: 'Follow-up OPD',
      description: 'Regular follow-up consultations for ongoing treatment and monitoring.',
      icon: Calendar,
    },
  ];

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
              Departments & Specialties
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Excel Hospital offers a comprehensive range of medical specialties and healthcare services to meet all your needs under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Medical Departments</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Specialized care across multiple medical disciplines
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <Link
                  key={dept.name}
                  to={dept.link}
                  className="group bg-white rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={dept.image}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
                  </div>
                  <div className="p-8">
                    <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={28} className="text-teal-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-navy-900 mb-3">{dept.name}</h3>
                    <p className="text-gray-600 mb-4">{dept.description}</p>
                    <div className="flex items-center text-teal-600 font-medium group-hover:gap-3 transition-all">
                      Learn More <ArrowRight size={18} className="ml-2" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPD Services */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-navy-900 mb-4">OPD Services</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Comprehensive outpatient care for all your medical needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {opdServices.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100 hover:shadow-soft transition-all duration-300">
                    <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-navy-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-500 to-teal-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Medical Assistance?</h2>
          <p className="text-teal-100 mb-8 max-w-2xl mx-auto">
            Visit our hospital or book an appointment with our specialist doctors
          </p>
          <Link
            to="/contact"
            className="bg-white text-teal-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
          >
            <Calendar size={20} />
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Departments;

import React from 'react';
import { Eye, CheckCircle, Clock, Shield, Award, Stethoscope } from 'lucide-react';

const EyeServices: React.FC = () => {
  const services = [
    {
      title: 'Cataract Surgery',
      description: 'Advanced phacoemulsification surgery with premium IOL implants for clear vision restoration.',
      icon: Eye,
      image: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Laser Vision Correction',
      description: 'LASIK and other laser refractive procedures to reduce dependence on glasses and contact lenses.',
      icon: Stethoscope,
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Glaucoma Management',
      description: 'Comprehensive glaucoma diagnosis, treatment, and surgical interventions for eye pressure control.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Retina Services',
      description: 'Diagnosis and treatment of retinal disorders including diabetic retinopathy and macular degeneration.',
      icon: Eye,
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Cornea Services',
      description: 'Corneal transplantation, treatment of corneal infections, and refractive surgery options.',
      icon: CheckCircle,
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Pediatric Ophthalmology',
      description: 'Specialized eye care for children including strabismus treatment and amblyopia management.',
      icon: Award,
      image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const facilities = [
    {
      title: 'Advanced Diagnostic Equipment',
      description: 'State-of-the-art ophthalmic diagnostic tools for accurate assessment.',
      icon: Stethoscope,
    },
    {
      title: 'Modern Operation Theaters',
      description: 'Fully equipped theaters with the latest surgical technology.',
      icon: Shield,
    },
    {
      title: 'Experienced Surgeons',
      description: 'Board-certified ophthalmologists with years of specialized experience.',
      icon: Award,
    },
    {
      title: 'Post-operative Care',
      description: 'Comprehensive follow-up care to ensure optimal recovery outcomes.',
      icon: Clock,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=2000&q=80"
            alt="Eye Care"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Eye & Laser Services
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              World-class eye care with advanced laser treatments and comprehensive ophthalmology services to protect and restore your vision.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Eye Care Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Comprehensive eye care solutions using the latest technology and techniques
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
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={24} className="text-blue-600" />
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

      {/* Facilities Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Facilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Modern infrastructure and advanced technology for exceptional eye care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <div key={facility.title} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 text-center">
                  <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{facility.title}</h3>
                  <p className="text-gray-600 text-sm">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Why Choose Our Eye Services?</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Excellence in ophthalmology with patient-centered care
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-teal-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Experienced Ophthalmologists</h3>
                    <p className="text-gray-400 text-sm">Our eye specialists have years of experience and are trained in the latest techniques.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-teal-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Advanced Technology</h3>
                    <p className="text-gray-400 text-sm">We use state-of-the-art diagnostic and surgical equipment for optimal outcomes.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-teal-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Affordable Care</h3>
                    <p className="text-gray-400 text-sm">Quality eye care services at competitive prices with transparent pricing.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="text-teal-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">Patient-Centered Approach</h3>
                    <p className="text-gray-400 text-sm">Personalized care plans tailored to each patient's unique needs and conditions.</p>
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

export default EyeServices;

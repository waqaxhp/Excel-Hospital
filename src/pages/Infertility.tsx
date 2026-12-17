import React from 'react';
import { Heart, Baby, Beaker, Microscope, CheckCircle, Users, Calendar } from 'lucide-react';

const Infertility: React.FC = () => {
  const services = [
    {
      title: 'Fertility Assessment',
      description: 'Comprehensive evaluation including hormone testing, ultrasound, and specialized diagnostics.',
      icon: Microscope,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Ovulation Induction',
      description: 'Medication-based treatments to stimulate ovulation and improve conception chances.',
      icon: Beaker,
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'IUI (Intrauterine Insemination)',
      description: 'Simplified assisted reproduction technique with prepared sperm placement.',
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1584362917165-526a968a0120?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'IVF (In Vitro Fertilization)',
      description: 'Advanced fertility treatment combining egg and sperm outside the body with embryo transfer.',
      icon: Baby,
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Male Infertility Treatment',
      description: 'Specialized treatments for male factor infertility including surgical options.',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Fertility Preservation',
      description: 'Egg and sperm freezing options for patients planning to delay parenthood.',
      icon: Beaker,
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const whyChooseUs = [
    {
      title: 'Experienced Specialists',
      description: 'Our fertility specialists have extensive training and success in reproductive medicine.',
      icon: CheckCircle,
    },
    {
      title: 'Advanced Laboratory',
      description: 'State-of-the-art IVF laboratory with advanced equipment and protocols.',
      icon: Microscope,
    },
    {
      title: 'Personalized Treatment',
      description: 'Customized treatment plans based on individual needs and circumstances.',
      icon: Heart,
    },
    {
      title: 'Counseling Support',
      description: 'Emotional and psychological support throughout the fertility journey.',
      icon: Users,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2000&q=80"
            alt="Infertility"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Infertility Specialist
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Specialized fertility treatments and reproductive medicine with compassionate care, advanced technology, and a supportive team to help you build your family.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Fertility Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Comprehensive fertility treatments using the latest reproductive technologies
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
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={24} className="text-purple-600" />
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

      {/* Why Choose Us Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Why Choose Our Fertility Center?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Excellence in reproductive medicine with patient-centered care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border border-purple-100 text-center">
                  <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Your Fertility Journey</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Step-by-step process to help you achieve your dream of parenthood
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">1. Initial Consultation</h3>
                    <p className="text-gray-400">Comprehensive evaluation of medical history, lifestyle factors, and initial fertility assessment.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">2. Diagnostic Testing</h3>
                    <p className="text-gray-400">Hormone profiling, ultrasound imaging, and specialized fertility tests to identify the cause.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">3. Treatment Planning</h3>
                    <p className="text-gray-400">Personalized treatment plan developed based on diagnosis and patient preferences.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">4. Treatment & Monitoring</h3>
                    <p className="text-gray-400">Implementation of treatment protocol with close monitoring and adjustment as needed.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Baby size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">5. Pregnancy Support</h3>
                    <p className="text-gray-400">Early pregnancy monitoring and ongoing support for successful outcomes.</p>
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

export default Infertility;

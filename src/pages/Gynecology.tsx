import React from 'react';
import { Baby, Heart, Shield, Stethoscope, CheckCircle, Users, Calendar } from 'lucide-react';

const Gynecology: React.FC = () => {
  const services = [
    {
      title: 'Prenatal Care',
      description: 'Comprehensive pregnancy care including regular check-ups, ultrasounds, and fetal monitoring.',
      icon: Baby,
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Gynecological Examinations',
      description: 'Routine pelvic exams, Pap smears, and screenings for women\'s health maintenance.',
      icon: Stethoscope,
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'High-Risk Pregnancy Care',
      description: 'Specialized care for complicated pregnancies with expert monitoring and intervention.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1584362917165-526a968a0120?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Fertility Treatments',
      description: 'Evaluation and treatment for fertility issues including ovulation induction and monitoring.',
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Menopause Management',
      description: 'Comprehensive care for women experiencing menopause including hormone therapy options.',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Minimally Invasive Surgery',
      description: 'Advanced laparoscopic and hysteroscopic procedures for various gynecological conditions.',
      icon: Stethoscope,
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const highlights = [
    {
      title: 'Expert Female Doctors',
      description: 'Our team includes experienced female gynecologists for patient comfort.',
      icon: CheckCircle,
    },
    {
      title: 'Modern Labor Rooms',
      description: 'Well-equipped labor and delivery rooms with advanced monitoring systems.',
      icon: Shield,
    },
    {
      title: '24/7 Emergency Care',
      description: 'Round-the-clock emergency services for obstetric and gynecological emergencies.',
      icon: Heart,
    },
    {
      title: 'Confidential Care',
      description: 'Private and confidential consultations in a comfortable environment.',
      icon: CheckCircle,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-900 via-pink-800 to-pink-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=2000&q=80"
            alt="Gynecology"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Gynecology & Women's Health
            </h1>
            <p className="text-xl text-pink-100 max-w-3xl mx-auto">
              Comprehensive women's healthcare services with compassion, expertise, and a patient-centered approach throughout every stage of life.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Gynecology Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Complete women's health services from adolescence through menopause and beyond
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
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={24} className="text-pink-600" />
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
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Why Choose Our Gynecology Department?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Providing exceptional women's healthcare with dignity and respect
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div key={highlight.title} className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-8 border border-pink-100 text-center">
                  <div className="w-14 h-14 bg-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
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

      {/* Pregnancy Care Timeline */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Pregnancy Care Journey</h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Comprehensive care throughout your pregnancy
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">First Trimester (Weeks 1-12)</h3>
                    <p className="text-gray-400">Initial confirmation, prenatal vitamins, early screening tests, and establishing care plan.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Second Trimester (Weeks 13-27)</h3>
                    <p className="text-gray-400">Anomaly ultrasound, regular check-ups, glucose screening, and monitoring fetal development.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Third Trimester (Weeks 28-40)</h3>
                    <p className="text-gray-400">Frequent monitoring, birth planning, preparation for delivery, and postpartum care planning.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Baby size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Postpartum Care</h3>
                    <p className="text-gray-400">Mother and baby check-ups, lactation support, and emotional health support.</p>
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

export default Gynecology;

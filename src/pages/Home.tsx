import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Stethoscope, Users, Calendar, ArrowRight, Star, Phone, MapPin, Award, CheckCircle, Clock } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2000&q=80"
            alt="Hospital Interior"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              <span className="text-teal-400 text-sm font-medium">Excellence in Healthcare</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              World-Class
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                Healthcare Services
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              Excel Hospital & Laser Eye Center provides exceptional medical care with cutting-edge technology, experienced specialists, and compassionate service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-teal-600 hover:to-teal-700 transition-all duration-300 shadow-soft hover:shadow-medium flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                Book Appointment
              </Link>
              <Link
                to="/departments"
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Our Services
                <ArrowRight size={20} />
              </Link>
            </div>

            {/* Quick Contact */}
            <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <Phone className="text-teal-400" size={20} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">24/7 Emergency</p>
                  <p className="text-white font-semibold">+92 XXX XXXXXXX</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <MapPin className="text-teal-400" size={20} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-semibold">City, Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 relative -mt-16 z-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-large p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-navy-900 mb-2">15+</div>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-navy-900 mb-2">50+</div>
                <p className="text-gray-600">Expert Doctors</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-navy-900 mb-2">10K+</div>
                <p className="text-gray-600">Happy Patients</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-navy-900 mb-2">24/7</div>
                <p className="text-gray-600">Emergency Care</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                About Our Hospital
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
                Your Health, Our Priority
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Excel Hospital & Laser Eye Center is a premier healthcare institution dedicated to providing exceptional medical services with compassion and cutting-edge technology. Our mission is to deliver the highest quality patient care while maintaining the highest standards of medical excellence.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="text-teal-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">Expert Medical Team</h4>
                    <p className="text-gray-600 text-sm">Highly qualified specialists with years of experience</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="text-teal-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">Advanced Technology</h4>
                    <p className="text-gray-600 text-sm">State-of-the-art medical equipment and facilities</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="text-teal-600" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">Patient-Centered Care</h4>
                    <p className="text-gray-600 text-sm">Compassionate approach focusing on your well-being</p>
                  </div>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-navy-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-navy-800 transition-colors"
              >
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80"
                alt="Hospital Team"
                className="rounded-2xl shadow-large w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-soft p-6 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Award className="text-teal-600" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-navy-900">15+</div>
                    <p className="text-gray-600 text-sm">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Departments */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-navy-100 text-navy-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Specialties
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Medical Departments
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Comprehensive healthcare services across multiple medical specialties
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link to="/eye-services" className="group bg-white rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=600&q=80"
                  alt="Eye Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <Stethoscope size={24} className="text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">Eye & Laser Services</h3>
                <p className="text-gray-600 mb-4">
                  Advanced eye care including laser treatments, cataract surgery, and comprehensive ophthalmology services.
                </p>
                <div className="flex items-center text-teal-600 font-medium group-hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </Link>

            <Link to="/gynecology" className="group bg-white rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80"
                  alt="Gynecology"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                  <Heart size={24} className="text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">Gynecology</h3>
                <p className="text-gray-600 mb-4">
                  Complete women's health services including prenatal care, gynecological exams, and reproductive health.
                </p>
                <div className="flex items-center text-teal-600 font-medium group-hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </Link>

            <Link to="/infertility" className="group bg-white rounded-2xl shadow-soft hover:shadow-large transition-all duration-300 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
                  alt="Infertility"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Users size={24} className="text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">Infertility Specialist</h3>
                <p className="text-gray-600 mb-4">
                  Specialized fertility treatments and reproductive medicine with compassionate care and advanced technology.
                </p>
                <div className="flex items-center text-teal-600 font-medium group-hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-teal-500/20 text-teal-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Why Choose Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Excellence in Every Aspect
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We are committed to providing exceptional healthcare with a patient-centered approach
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center mb-6">
                <Star size={28} className="text-teal-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Expert Doctors</h3>
              <p className="text-gray-400">Highly qualified and experienced medical professionals dedicated to your care</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center mb-6">
                <Stethoscope size={28} className="text-teal-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Modern Equipment</h3>
              <p className="text-gray-400">State-of-the-art medical technology and advanced diagnostic facilities</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center mb-6">
                <Heart size={28} className="text-teal-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Compassionate Care</h3>
              <p className="text-gray-400">Patient-centered approach with empathy, respect, and personalized attention</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center mb-6">
                <Clock size={28} className="text-teal-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">24/7 Service</h3>
              <p className="text-gray-400">Round-the-clock emergency care and support whenever you need us</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Gallery */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-navy-100 text-navy-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Facilities
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Modern Medical Facilities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              State-of-the-art infrastructure designed for your comfort and care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80"
                alt="Operation Theater"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent flex items-end p-6">
                <h3 className="text-white font-semibold text-lg">Modern Operation Theaters</h3>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=600&q=80"
                alt="Laboratory"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent flex items-end p-6">
                <h3 className="text-white font-semibold text-lg">Advanced Laboratory</h3>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=600&q=80"
                alt="Patient Room"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent flex items-end p-6">
                <h3 className="text-white font-semibold text-lg">Comfortable Patient Rooms</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Patient Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Genuine experiences from patients who trusted us with their health
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "The care I received at Excel Hospital was exceptional. The doctors were knowledgeable and the staff was incredibly supportive throughout my treatment."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-navy-200 rounded-full flex items-center justify-center">
                  <span className="text-navy-700 font-semibold">SA</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Sarah Ahmed</h4>
                  <p className="text-gray-500 text-sm">Eye Surgery Patient</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "The gynecology department provided excellent prenatal care. I felt safe and well-cared for throughout my pregnancy journey."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
                  <span className="text-pink-700 font-semibold">FK</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Fatima Khan</h4>
                  <p className="text-gray-500 text-sm">Gynecology Patient</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "After years of trying, the infertility specialists helped us achieve our dream. Their expertise and compassion made all the difference."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 font-semibold">MR</span>
                </div>
                <div>
                  <h4 className="font-semibold text-navy-900">Maria Rashid</h4>
                  <p className="text-gray-500 text-sm">Infertility Treatment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-500 to-teal-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Exceptional Care?
          </h2>
          <p className="text-teal-100 mb-8 max-w-2xl mx-auto text-lg">
            Contact us today to schedule an appointment with our experienced medical team. Your health is our priority.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-teal-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone size={20} />
              Contact Us Now
            </Link>
            <Link
              to="/departments"
              className="bg-teal-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              Our Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

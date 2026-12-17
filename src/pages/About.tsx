import React from 'react';
import { Heart, Target, Eye, Users, Award, Shield, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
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
              About Excel Hospital
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A premier healthcare institution dedicated to excellence, compassion, and cutting-edge medical care
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Excel Hospital & Laser Eye Center is a premier healthcare institution dedicated to providing exceptional medical services with compassion and cutting-edge technology. Our mission is to deliver the highest quality patient care while maintaining the highest standards of medical excellence.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-teal-600" size={32} />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Compassionate Care</h3>
                <p className="text-gray-600 text-sm">Patient-centered approach with empathy and respect</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-teal-600" size={32} />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Medical Excellence</h3>
                <p className="text-gray-600 text-sm">Highest standards of healthcare delivery</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-teal-600" size={32} />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Advanced Technology</h3>
                <p className="text-gray-600 text-sm">State-of-the-art medical equipment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-soft p-8">
              <div className="w-14 h-14 bg-navy-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="text-navy-700" size={28} />
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, affordable, and high-quality healthcare services to our community with a focus on patient-centered care, medical excellence, and continuous innovation. We strive to make a positive impact on the health and well-being of every patient we serve.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-soft p-8">
              <div className="w-14 h-14 bg-navy-100 rounded-xl flex items-center justify-center mb-6">
                <Eye className="text-navy-700" size={28} />
              </div>
              <h2 className="text-3xl font-bold text-navy-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the leading healthcare provider in the region, recognized for clinical excellence, compassionate care, and commitment to improving the health and well-being of our patients. We aim to set new standards in healthcare delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-navy-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Award className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Excellence</h3>
              <p className="text-gray-600">We strive for the highest standards in everything we do, from patient care to medical procedures.</p>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Compassion</h3>
              <p className="text-gray-600">We treat every patient with empathy, respect, and dignity, understanding their unique needs.</p>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Integrity</h3>
              <p className="text-gray-600">We maintain the highest ethical standards in our practice and build trust through transparency.</p>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Target className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Innovation</h3>
              <p className="text-gray-600">We embrace new technologies, treatments, and methodologies to improve patient outcomes.</p>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Teamwork</h3>
              <p className="text-gray-600">We collaborate across departments and specialties to achieve the best patient outcomes.</p>
            </div>
            <div className="bg-gradient-to-br from-navy-50 to-white rounded-2xl p-8 border border-navy-100">
              <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                <Eye className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-3">Accountability</h3>
              <p className="text-gray-600">We take responsibility for our actions and continuously strive to improve our services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-navy-900 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Medical Team</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Dedicated professionals committed to your health and well-being</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Our hospital is staffed by highly qualified and experienced medical professionals who are dedicated to providing personalized care to each patient. Our team includes specialized doctors, nurses, and support staff who work together to ensure the best possible outcomes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-teal-400 mb-2">50+</div>
                <p className="text-gray-300">Expert Doctors</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-teal-400 mb-2">100+</div>
                <p className="text-gray-300">Nursing Staff</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-3xl font-bold text-teal-400 mb-2">24/7</div>
                <p className="text-gray-300">Support Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-teal-500 to-teal-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Our Healthcare Family</h2>
          <p className="text-teal-100 mb-8 max-w-2xl mx-auto">
            Experience the difference of compassionate, world-class healthcare
          </p>
          <button className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
            Contact Us Today
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;

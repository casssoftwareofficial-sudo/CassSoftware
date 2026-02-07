'use client';

import { motion } from 'framer-motion';
import { 
  Code, Database, Cloud, Shield, Smartphone, 
  Globe, Cpu, BarChart, Users, ArrowRight, CheckCircle,
  Star, TrendingUp, Award, MapPin, Phone, Mail
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "Web Development",
    description: "Custom web applications using modern frameworks"
  },
  {
    icon: <Cloud className="w-8 h-8" />,
    title: "Cloud Services",
    description: "Cloud migration and management solutions"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Cybersecurity",
    description: "Comprehensive security solutions"
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "Mobile Development",
    description: "Native and cross-platform apps"
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "AI & Machine Learning",
    description: "Cutting-edge AI solutions"
  },
  {
    icon: <BarChart className="w-8 h-8" />,
    title: "IT Consulting",
    description: "Strategic IT consulting services"
  }
];

const testimonials = [
  {
    name: "James Wilson",
    role: "CEO, TechCorp Australia",
    content: "CASS Software transformed our Australian operations with their innovative cloud solutions. Their understanding of the APAC market is exceptional!",
    rating: 5,
    country: "Australia"
  },
  {
    name: "Priya Sharma",
    role: "CTO, InnovateTech India",
    content: "Outstanding service delivery and deep understanding of Indian business needs. They helped us scale across multiple cities seamlessly.",
    rating: 5,
    country: "India"
  },
  {
    name: "Michael Chen",
    role: "Director, KiwiTech New Zealand",
    content: "Professional team, excellent communication, and outstanding results. Perfect partner for New Zealand's growing tech sector.",
    rating: 5,
    country: "New Zealand"
  }
];

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "200+", label: "Happy Clients" },
  { number: "15+", label: "Years Experience" },
  { number: "3", label: "Countries Served" }
];

const regionalOffices = [
  {
    country: "Australia",
    city: "Sydney",
    flag: "🇦🇺",
    address: "Level 25, Tower One, 100 Barangaroo Avenue",
    phone: "+61 2 9374 4000",
    email: "au@casssoftware.com"
  },
  {
    country: "New Zealand", 
    city: "Auckland",
    flag: "🇳🇿",
    address: "Level 15, Commercial Bay, 181 Queen Street",
    phone: "+64 9 379 5000",
    email: "nz@casssoftware.com"
  },
  {
    country: "India",
    city: "Mumbai",
    flag: "🇮🇳", 
    address: "Unit 501, World Trade Center, Cuffe Parade",
    phone: "+91 22 6174 3000",
    email: "in@casssoftware.com"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />

      {/* Hero Section with Banner */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Banner */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/80 to-indigo-900/90"></div>
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80"
              alt="Technology Background"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-sm text-blue-100 px-4 py-2 rounded-full text-sm font-medium">
                  🌏 Serving Australia • New Zealand • India
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Transform Your Business with
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"> Cutting-Edge IT Solutions</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Leading IT solutions provider across Australia, New Zealand, and India. 
                We deliver world-class technology services tailored for the APAC region's dynamic business landscape.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/contact"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2 font-semibold shadow-lg"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  href="/services"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Code />, label: "Web Dev", color: "bg-blue-500/20 backdrop-blur-sm text-blue-300 border border-blue-400/30" },
                  { icon: <Cloud />, label: "Cloud", color: "bg-green-500/20 backdrop-blur-sm text-green-300 border border-green-400/30" },
                  { icon: <Shield />, label: "Security", color: "bg-red-500/20 backdrop-blur-sm text-red-300 border border-red-400/30" },
                  { icon: <Cpu />, label: "AI/ML", color: "bg-purple-500/20 backdrop-blur-sm text-purple-300 border border-purple-400/30" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className={`${item.color} p-6 rounded-xl flex flex-col items-center justify-center backdrop-blur-sm border`}
                  >
                    <div className="w-12 h-12 mb-2">{item.icon}</div>
                    <span className="font-semibold">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We offer a wide range of IT services designed to meet the diverse needs of modern businesses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-4">
                  {service.description}
                </p>
                <Link 
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/services"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Why Choose CASS Software?
              </h2>
              <div className="space-y-4">
                {[
                  "Expert team with 10+ years of experience",
                  "24/7 technical support and maintenance",
                  "Cutting-edge technology solutions",
                  "Customized strategies for your business",
                  "Proven track record of successful projects"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link 
                  href="/about"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Learn About Our Company
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl"
            >
              <Award className="w-16 h-16 text-blue-600 mb-4" />
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Industry Recognition
              </h3>
              <p className="text-slate-700 mb-6">
                Recognized as a leading IT solutions provider with multiple awards and certifications 
                for excellence in service delivery and innovation.
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <div className="font-semibold">4.9/5</div>
                  <div className="text-sm text-slate-600">Client Rating</div>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="font-semibold">95%</div>
                  <div className="text-sm text-slate-600">Success Rate</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Regional Offices Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Regional Offices
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Strategically located across Australia, New Zealand, and India to serve you better
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {regionalOffices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{office.flag}</div>
                  <h3 className="text-2xl font-bold text-slate-900">{office.country}</h3>
                  <div className="text-blue-600 font-medium">{office.city}</div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 text-sm">{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-slate-600 text-sm">{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-slate-600 text-sm">{office.email}</span>
                  </div>
                </div>
                <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium group-hover:scale-105 transition-transform">
                  Contact Office
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              What Our APAC Clients Say
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Trusted by leading businesses across Australia, New Zealand, and India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-50 to-blue-50 p-6 rounded-xl shadow-sm border border-slate-200"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-slate-500 bg-white px-2 py-1 rounded-full">
                    {testimonial.country}
                  </span>
                </div>
                <p className="text-slate-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-slate-600 text-sm">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                🌏 Local Support • Global Expertise
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business Across APAC?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Let's discuss how our regional expertise and world-class IT solutions can help you achieve your business goals in Australia, New Zealand, and India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link 
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-slate-100 transition-all font-semibold shadow-lg transform hover:scale-105"
              >
                Get Started Today
              </Link>
              <Link 
                href="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-all font-semibold"
              >
                View Our Services
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-blue-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">24/7 Support Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Local Time Zones Covered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Free Consultation</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { 
  Users, Target, Lightbulb, Award, Clock, CheckCircle,
  ArrowRight, MapPin, Mail, Phone, Globe, Star
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    image: "/team/sarah.jpg",
    bio: "15+ years of experience in IT strategy and digital transformation. Led over 200 successful projects.",
    expertise: ["Strategic Planning", "Digital Transformation", "IT Consulting"]
  },
  {
    name: "Michael Chen",
    role: "CTO",
    image: "/team/michael.jpg",
    bio: "Expert in cloud architecture and scalable systems. Former senior engineer at major tech companies.",
    expertise: ["Cloud Architecture", "DevOps", "System Design"]
  },
  {
    name: "Emily Rodriguez",
    role: "Lead Developer",
    image: "/team/emily.jpg",
    bio: "Full-stack developer with expertise in modern web technologies and mobile applications.",
    expertise: ["Web Development", "Mobile Apps", "UI/UX Design"]
  },
  {
    name: "David Kim",
    role: "Security Specialist",
    image: "/team/david.jpg",
    bio: "Cybersecurity expert with certifications in ethical hacking and security auditing.",
    expertise: ["Cybersecurity", "Penetration Testing", "Security Audits"]
  }
];

const companyStats = [
  {
    number: "500+",
    label: "Projects Completed",
    description: "Successfully delivered projects across various industries"
  },
  {
    number: "200+",
    label: "Happy Clients",
    description: "Long-term partnerships with satisfied customers"
  },
  {
    number: "15+",
    label: "Years Experience",
    description: "Deep industry expertise and knowledge"
  },
  {
    number: "50+",
    label: "Team Members",
    description: "Skilled professionals dedicated to your success"
  }
];

const coreValues = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Client-Centric Approach",
    description: "We put our clients at the center of everything we do, ensuring their success is our success."
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Innovation",
    description: "We embrace cutting-edge technologies and creative solutions to solve complex problems."
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Excellence",
    description: "We strive for excellence in every project, delivering quality that exceeds expectations."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Collaboration",
    description: "We believe in the power of teamwork and transparent communication with our clients."
  }
];

const timeline = [
  {
    year: "2009",
    title: "Company Founded",
    description: "Started as a small web development agency with a vision to transform businesses through technology."
  },
  {
    year: "2012",
    title: "Expansion",
    description: "Expanded services to include mobile development and cloud solutions."
  },
  {
    year: "2015",
    title: "Growth Phase",
    description: "Reached 100+ clients and expanded team to 20+ professionals."
  },
  {
    year: "2018",
    title: "Innovation Hub",
    description: "Launched AI and machine learning services to meet growing market demands."
  },
  {
    year: "2021",
    title: "Digital Transformation",
    description: "Helped 50+ businesses with their digital transformation journey."
  },
  {
    year: "2024",
    title: "Future Ready",
    description: "Continuing to innovate and expand our service offerings globally."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              About
              <span className="text-blue-600"> CASS Software</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-12">
              Your trusted partner for comprehensive IT solutions and digital transformation. 
              We've been helping businesses thrive in the digital age for over 15 years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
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
                <div className="text-xl font-semibold text-slate-900 mb-2">
                  {stat.label}
                </div>
                <div className="text-slate-600">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              The principles that guide everything we do and every decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              From a small startup to a leading IT solutions provider
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-1/2"></div>
                <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white z-10"></div>
                <div className="w-1/2 px-8">
                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <div className="text-blue-600 font-bold mb-2">{item.year}</div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Talented professionals dedicated to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                  <Users className="w-16 h-16 text-blue-600" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-1">
                    {member.name}
                  </h3>
                  <div className="text-blue-600 font-medium mb-3">{member.role}</div>
                  <p className="text-slate-600 text-sm mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Work With Us?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our family of satisfied clients and let's create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors font-semibold"
              >
                Get In Touch
              </Link>
              <Link 
                href="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

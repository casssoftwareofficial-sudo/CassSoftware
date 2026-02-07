'use client';

import { motion } from 'framer-motion';
import { 
  Code, Database, Cloud, Shield, Smartphone, 
  Globe, Cpu, BarChart, ArrowRight, CheckCircle,
  Clock, Users, Zap, TrendingUp
} from 'lucide-react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

const services = [
  {
    id: 'web-development',
    icon: <Code className="w-12 h-12" />,
    title: "Web Development",
    description: "Custom web applications using modern frameworks and technologies",
    detailedDescription: "We build scalable, secure, and high-performance web applications tailored to your business needs. Our team specializes in React, Next.js, Node.js, and modern web technologies.",
    features: [
      "Custom Web Applications",
      "E-commerce Solutions",
      "Progressive Web Apps (PWA)",
      "API Development",
      "Performance Optimization",
      "Cross-browser Compatibility"
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL"],
    pricing: {
      starter: "Starting from $5,000",
      timeline: "4-8 weeks"
    }
  },
  {
    id: 'database-solutions',
    icon: <Database className="w-12 h-12" />,
    title: "Database Solutions",
    description: "Database design, optimization, and management services",
    detailedDescription: "Expert database solutions ensuring data integrity, performance, and scalability. We work with both SQL and NoSQL databases to meet your specific requirements.",
    features: [
      "Database Design & Architecture",
      "Performance Optimization",
      "Data Migration",
      "Backup & Recovery Solutions",
      "Database Security",
      "Real-time Analytics"
    ],
    technologies: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "GraphQL"],
    pricing: {
      starter: "Starting from $3,000",
      timeline: "2-6 weeks"
    }
  },
  {
    id: 'cloud-services',
    icon: <Cloud className="w-12 h-12" />,
    title: "Cloud Services",
    description: "Cloud migration, deployment, and management on AWS, Azure, and GCP",
    detailedDescription: "Comprehensive cloud solutions to modernize your infrastructure. We help you migrate, deploy, and manage applications on leading cloud platforms.",
    features: [
      "Cloud Migration Strategy",
      "Infrastructure as Code (IaC)",
      "DevOps Implementation",
      "Serverless Architecture",
      "Container Orchestration",
      "Cloud Security & Compliance"
    ],
    technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"],
    pricing: {
      starter: "Starting from $4,000",
      timeline: "3-8 weeks"
    }
  },
  {
    id: 'cybersecurity',
    icon: <Shield className="w-12 h-12" />,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets",
    detailedDescription: "Protect your business from cyber threats with our comprehensive security solutions. We provide end-to-end security services to safeguard your digital assets.",
    features: [
      "Security Audits & Assessments",
      "Penetration Testing",
      "Security Monitoring",
      "Incident Response",
      "Compliance Management",
      "Security Training"
    ],
    technologies: ["SIEM", "Firewall Management", "IDS/IPS", "Encryption", "OAuth 2.0", "JWT"],
    pricing: {
      starter: "Starting from $6,000",
      timeline: "4-10 weeks"
    }
  },
  {
    id: 'mobile-development',
    icon: <Smartphone className="w-12 h-12" />,
    title: "Mobile Development",
    description: "Native and cross-platform mobile app development",
    detailedDescription: "Create engaging mobile experiences for iOS and Android. We develop native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: [
      "iOS App Development",
      "Android App Development",
      "Cross-platform Apps",
      "App Store Optimization",
      "Mobile UI/UX Design",
      "App Maintenance & Support"
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "React Native", "Expo"],
    pricing: {
      starter: "Starting from $8,000",
      timeline: "6-12 weeks"
    }
  },
  {
    id: 'digital-marketing',
    icon: <Globe className="w-12 h-12" />,
    title: "Digital Marketing",
    description: "SEO, social media marketing, and online brand management",
    detailedDescription: "Boost your online presence with our comprehensive digital marketing services. We help you reach your target audience and grow your business online.",
    features: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Content Marketing",
      "PPC Advertising",
      "Email Marketing",
      "Analytics & Reporting"
    ],
    technologies: ["Google Analytics", "SEMrush", "HubSpot", "Mailchimp", "Facebook Ads", "Google Ads"],
    pricing: {
      starter: "Starting from $2,000/month",
      timeline: "Ongoing"
    }
  },
  {
    id: 'ai-machine-learning',
    icon: <Cpu className="w-12 h-12" />,
    title: "AI & Machine Learning",
    description: "Cutting-edge AI solutions and machine learning implementations",
    detailedDescription: "Leverage the power of AI and machine learning to transform your business. We develop intelligent solutions that automate processes and provide valuable insights.",
    features: [
      "Predictive Analytics",
      "Natural Language Processing",
      "Computer Vision",
      "Recommendation Systems",
      "Chatbot Development",
      "ML Model Deployment"
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI API", "AWS SageMaker"],
    pricing: {
      starter: "Starting from $10,000",
      timeline: "8-16 weeks"
    }
  },
  {
    id: 'it-consulting',
    icon: <BarChart className="w-12 h-12" />,
    title: "IT Consulting",
    description: "Strategic IT consulting and digital transformation services",
    detailedDescription: "Transform your business with strategic IT consulting. We help you leverage technology to achieve your business goals and stay competitive.",
    features: [
      "Digital Transformation Strategy",
      "IT Roadmap Planning",
      "Technology Assessment",
      "Process Optimization",
      "Change Management",
      "Vendor Selection"
    ],
    technologies: ["Agile Methodology", "ITIL", "TOGAF", "Scrum", "Kanban", "Lean IT"],
    pricing: {
      starter: "Starting from $3,000",
      timeline: "2-4 weeks"
    }
  }
];

export default function ServicesPage() {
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
              Our Comprehensive
              <span className="text-blue-600"> IT Services</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-12">
              We offer a wide range of IT services designed to meet the diverse needs of modern businesses. 
              From web development to AI solutions, we've got you covered with cutting-edge technology solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="p-8">
                  <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span>{service.pricing.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>{service.pricing.starter}</span>
                    </div>
                  </div>

                  <Link 
                    href={`/services/${service.id}`}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold group"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our IT services can help you achieve your business goals and stay ahead of the competition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-slate-100 transition-colors font-semibold"
              >
                Get Started Today
              </Link>
              <Link 
                href="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-colors font-semibold"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

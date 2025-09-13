import React from 'react';
import { Code, Database, Cloud, Shield, Zap, Users, Target, Smartphone, Globe, Cpu, Server, Atom } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const services = [
    { icon: <Code className="w-8 h-8" />, title: "Custom Software Development", desc: "Tailored solutions built with modern technologies" },
    { icon: <Database className="w-8 h-8" />, title: "Database Design & Management", desc: "Optimized data architecture and management systems" },
    { icon: <Cloud className="w-8 h-8" />, title: "Cloud Solutions", desc: "Scalable cloud infrastructure and migration services" },
    { icon: <Shield className="w-8 h-8" />, title: "Security Integration", desc: "Built-in security features and best practices" },
    { icon: <Smartphone className="w-8 h-8" />, title: "Mobile App Development", desc: "Cross-platform mobile applications" },
    { icon: <Globe className="w-8 h-8" />, title: "Web Development", desc: "Responsive and dynamic web applications" }
  ];

  const technologies = [
    { icon: <Code className="w-8 h-8 text-purple-500" />, name: "Java" },
    { icon: <Code className="w-8 h-8 text-blue-200" />, name: "PHP" },
    { icon: <Atom className="w-8 h-8 text-blue-400" />, name: "React" },
    { icon: <Server className="w-8 h-8 text-green-400" />, name: "Node.js" },
    { icon: <Code className="w-8 h-8 text-yellow-300" />, name: "Python" },
    { icon: <Cloud className="w-8 h-8 text-orange-400" />, name: "AWS" },
    { icon: <Smartphone className="w-8 h-8 text-blue-500" />, name: "React Native" },
    { icon: <Database className="w-8 h-8 text-green-500" />, name: "MongoDB" },
    { icon: <Code className="w-8 h-8 text-blue-600" />, name: "TypeScript" },
    { icon: <Database className="w-8 h-8 text-blue-300" />, name: "MySql" },
    { icon: <Code className="w-8 h-8 text-yellow-500" />, name: "Javascript" },
    { icon: <Code className="w-8 h-8 text-red-500" />, name: "ect..." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen overflow-x-hidden relative">
        {/* Custom Styles */}
        <style jsx>{`
          .glassmorphism {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
          }

          .neon-border {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3);
            animation: neon-pulse 2s ease-in-out infinite alternate;
          }

          .neon-border-green {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3);
            animation: neon-pulse-green 2s ease-in-out infinite alternate;
          }

          .neon-border-purple {
            box-shadow: 0 0 20px rgba(147, 51, 234, 0.5), 0 0 40px rgba(147, 51, 234, 0.3);
            animation: neon-pulse-purple 2s ease-in-out infinite alternate;
          }

          @keyframes neon-pulse {
            from { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3); }
            to { box-shadow: 0 0 30px rgba(59, 130, 246, 0.8), 0 0 60px rgba(59, 130, 246, 0.5); }
          }

          @keyframes neon-pulse-green {
            from { box-shadow: 0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3); }
            to { box-shadow: 0 0 30px rgba(34, 197, 94, 0.8), 0 0 60px rgba(34, 197, 94, 0.5); }
          }

          @keyframes neon-pulse-purple {
            from { box-shadow: 0 0 20px rgba(147, 51, 234, 0.5), 0 0 40px rgba(147, 51, 234, 0.3); }
            to { box-shadow: 0 0 30px rgba(147, 51, 234, 0.8), 0 0 60px rgba(147, 51, 234, 0.5); }
          }

          .floating-particles {
            position: absolute;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          .particle {
            position: absolute;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            animation: float-particle 15s linear infinite;
          }

          @keyframes float-particle {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
          }

          .tilt-card {
            transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
            transform-style: preserve-3d;
          }

          .tilt-card:hover {
            transform: rotateX(10deg) rotateY(10deg) scale(1.05);
          }

          .mesh-gradient {
            background: radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.3) 0%, transparent 50%);
          }

          .code-animation {
            animation: code-glow 3s ease-in-out infinite alternate;
          }

          @keyframes code-glow {
            from { text-shadow: 0 0 10px rgba(59, 130, 246, 0.5); }
            to { text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 0 0 30px rgba(59, 130, 246, 0.6); }
          }

          .tech-stack-item {
            animation: tech-fade-in 0.8s ease-out forwards;
            opacity: 0;
          }

          @keyframes tech-fade-in {
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>

        {/* Floating Particles Background */}
        <div className="floating-particles">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                animationDelay: `${Math.random() * 15}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            ></div>
          ))}
        </div>

        <div className="relative z-10 py-20 px-6">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className="mb-8">
              <Cpu className="w-20 h-20 mx-auto text-gray-400 mb-6 animate-pulse" />
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-gray-400 via-gray-300 to-white bg-clip-text text-transparent mb-6 code-animation">
                Software Development
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
                Crafting innovative digital solutions that drive business growth and technological excellence
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact">
                <button className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Start Your Project
                </button>
              </Link>
              <Link to="/about">
                <button className="glassmorphism text-gray-200 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-white/20">
                  Learn More
                </button>
              </Link>
            </div>
          </div>

          {/* Services Section */}
          <div className="max-w-7xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-16">
              Our Services
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="tilt-card glassmorphism rounded-xl p-8 hover:shadow-2xl transition-all duration-500 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-blue-400 mb-4 group-hover:text-purple-400 transition-colors duration-300 group-hover:scale-110 transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-200 group-hover:text-gray-100 transition-colors duration-300">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack Section */}
          <div className="max-w-6xl mx-auto mb-20">
            <div className="glassmorphism rounded-2xl p-12">
              <h2 className="text-3xl font-bold text-center text-white mb-12">
                Technology Stack
              </h2>
              <div className="grid  sm:grid-cols-2 md:grid-cols-4 gap-6">
                {technologies.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="tech-stack-item text-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="mb-2 flex justify-center items-center ">
                      {tech.icon} <span className='text-white ms-5 font-bold'>{tech.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="max-w-7xl mx-auto mb-20">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="tilt-card glassmorphism neon-border rounded-xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Agile Development</h3>
                <p className="text-gray-200">
                  Iterative development approach ensuring flexibility and rapid delivery of high-quality software solutions.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="tilt-card glassmorphism neon-border-green rounded-xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Expert Team</h3>
                <p className="text-gray-200">
                  Skilled developers with expertise in modern technologies and best practices for scalable applications.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="tilt-card glassmorphism neon-border-purple rounded-xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <Zap className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Performance Optimized</h3>
                <p className="text-gray-200">
                  High-performance applications built with optimization techniques and modern architectural patterns.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="text-center">
            <div className="glassmorphism rounded-xl p-12 max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-6">
                Ready to Build Something Amazing?
              </h3>
              <p className="text-xl text-gray-200 mb-8">
                Let's collaborate to bring your software vision to life with cutting-edge technology and expert development.
              </p>
              <Link to="/contact">
                <button className="bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700 hover:from-gray-600 hover:via-gray-700 hover:to-gray-800 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-3 mx-auto">
                  <Code className="w-6 h-6" />
                  Get Started Today
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

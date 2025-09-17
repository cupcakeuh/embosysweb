import React from 'react';
import { ArrowRight, Code, Cpu, Cloud, Smartphone, Users, Award, BookOpen } from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  const features = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Embedded Systems",
      description: "Master microcontrollers, hardware interfacing, and real-time systems"
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Internet of Things",
      description: "Build connected devices and smart IoT solutions"
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Web Development",
      description: "Full-stack development with modern frameworks and technologies"
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Computing",
      description: "Deploy and scale applications on AWS, Azure, and other platforms"
    }
  ];

  const stats = [
    { number: "500+", label: "Students Trained" },
    { number: "50+", label: "Projects Completed" },
    { number: "5+", label: "Industry Partners" },
    { number: "95%", label: "Intenship Training" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Future with
              <span className="block text-orange-400">EMBOSYS Technical Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Bridge the gap between academic knowledge and real-world applications through hands-on training in embedded systems, IoT, and modern technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setCurrentPage('courses')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Explore Courses</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button 
                onClick={() => setCurrentPage('about')}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Master In-Demand Technologies
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive training programs cover the most sought-after skills in today's tech industry
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-gray-50 p-8 rounded-xl hover:bg-blue-50 transition-all duration-300 hover:shadow-lg">
                <div className="text-blue-600 group-hover:text-blue-700 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-300">
              Building careers and transforming lives through quality education
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-orange-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs Preview */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Flexible Training Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our range of programs designed to fit your schedule and career goals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Inplant Training */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-semibold text-gray-900">Inplant Training</h3>
                  <p className="text-gray-600">Hands-on learning with mini projects</p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">5 Days Program</span>
                  <span className="text-blue-600 font-semibold">Certificate Included</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Up to 2 Months</span>
                  <span className="text-blue-600 font-semibold">Mini Project</span>
                </div>
              </div>
              <button 
                onClick={() => setCurrentPage('course-explore')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Learn More
              </button>
            </div>

            {/* Internship Program */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-orange-200">
              <div className="flex items-center mb-6">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-semibold text-gray-900">Internship Program</h3>
                  <p className="text-gray-600">Professional experience </p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                  <span className="text-gray-700">2 Months Training</span>
                  <span className="text-orange-600 font-semibold">.........</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                  <span className="text-gray-700">1 month Internship</span>
                  <span className="text-orange-600 font-semibold">Experience Certificate</span>
                </div>
              </div>
              <button 
                onClick={() => setCurrentPage('course-explore')}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Tech Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of students who have transformed their careers with EMBOSYS Technical Solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('courses')}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Browse Courses
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
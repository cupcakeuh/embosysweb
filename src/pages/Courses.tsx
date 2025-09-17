import React from 'react';
import { BrainCircuit as Circuit, Smartphone, Code, Server, Globe, Cloud, ArrowRight, Clock, Users, Award } from 'lucide-react';

interface CoursesProps {
  setCurrentPage: (page: string) => void;
  setSelectedCourse: (courseId: string) => void;
}

const Courses: React.FC<CoursesProps> = ({ setCurrentPage, setSelectedCourse }) => {
  const courses = [
    {
      id: 'pcb-design',
      icon: <Circuit className="h-8 w-8" />,
      title: "Printed Circuit Board (PCB)",
      description: "Learn PCB design, fabrication, and implementation with industry-standard tools and techniques.",
      duration: "8-12 weeks",
      level: "Intermediate",
      students: "150+",
      color: "blue"
    },
    {
      id: 'embedded-systems',
      icon: <Circuit className="h-8 w-8" />,
      title: "Embedded Systems",
      description: "Master microcontrollers, C programming, hardware interfacing, and real-time systems.",
      duration: "12-16 weeks",
      level: "Beginner to Advanced",
      students: "200+",
      color: "green"
    },
    {
      id: 'iot-development',
      icon: <Smartphone className="h-8 w-8" />,
      title: "Internet of Things (IoT)",
      description: "Build connected devices, sensor networks, and smart IoT solutions for modern applications.",
      duration: "10-14 weeks",
      level: "Intermediate",
      students: "180+",
      color: "purple"
    },
    {
      id: 'frontend-development',
      icon: <Code className="h-8 w-8" />,
      title: "Front-End Development",
      description: "Create beautiful, responsive user interfaces with HTML, CSS, JavaScript, and modern frameworks.",
      duration: "8-12 weeks",
      level: "Beginner",
      students: "250+",
      color: "orange"
    },
    {
      id: 'backend-development',
      icon: <Server className="h-8 w-8" />,
      title: "Back-End Development",
      description: "Build robust server-side applications, APIs, and database management systems.",
      duration: "10-14 weeks",
      level: "Intermediate",
      students: "180+",
      color: "red"
    },
    {
      id: 'fullstack-development',
      icon: <Globe className="h-8 w-8" />,
      title: "Full Stack Development",
      description: "Complete end-to-end web development covering both front-end and back-end technologies.",
      duration: "16-20 weeks",
      level: "Intermediate to Advanced",
      students: "120+",
      color: "indigo"
    },
    {
      id: 'cloud-computing',
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Computing",
      description: "Learn AWS, Azure basics, deployment strategies, and scalable cloud architecture.",
      duration: "8-12 weeks",
      level: "Intermediate",
      students: "100+",
      color: "teal"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "from-blue-500 to-blue-600 bg-blue-100 text-blue-600 border-blue-200",
      green: "from-green-500 to-green-600 bg-green-100 text-green-600 border-green-200",
      purple: "from-purple-500 to-purple-600 bg-purple-100 text-purple-600 border-purple-200",
      orange: "from-orange-500 to-orange-600 bg-orange-100 text-orange-600 border-orange-200",
      red: "from-red-500 to-red-600 bg-red-100 text-red-600 border-red-200",
      indigo: "from-indigo-500 to-indigo-600 bg-indigo-100 text-indigo-600 border-indigo-200",
      teal: "from-teal-500 to-teal-600 bg-teal-100 text-teal-600 border-teal-200"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const handleCourseClick = (courseId: string) => {
    setSelectedCourse(courseId);
    setCurrentPage('course-detail');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Course Catalog
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive training programs designed to make you industry-ready with hands-on experience and real-world projects.
            </p>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Master In-Demand Skills
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Each course is carefully crafted with industry experts to ensure you gain practical, job-ready skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => {
              const colors = getColorClasses(course.color);
              const [bgClass, iconBgClass, textClass, borderClass] = colors.split(' ');
              
              return (
                <div key={index} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border ${borderClass} group cursor-pointer`}>
                  {/* Card Header */}
                  <div className={`bg-gradient-to-r ${bgClass} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white/20 p-3 rounded-lg">
                        {course.icon}
                      </div>
                      <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                        {course.level}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Course Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-2" />
                        <span>{course.students} enrolled</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button 
                      onClick={() => handleCourseClick(course.id)}
                      className={`w-full bg-gradient-to-r ${bgClass} text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 group-hover:shadow-lg flex items-center justify-center space-x-2`}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Courses?
            </h2>
            <p className="text-xl text-gray-600">
              Every course comes with comprehensive support and real-world application
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Hands-On Projects</h3>
              <p className="text-gray-600">Work on real projects that you can showcase in your portfolio</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Mentorship</h3>
              <p className="text-gray-600">Learn from industry professionals with years of experience</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Industry Certification</h3>
              <p className="text-gray-600">Receive recognized certificates upon successful completion</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Job Placement Support</h3>
              <p className="text-gray-600">Career guidance and job placement assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Learning Journey
            </h2>
            <p className="text-xl text-gray-600">
              A structured approach to mastering technology skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Foundation</h3>
              <p className="text-gray-600">Learn core concepts and theoretical knowledge</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Practice</h3>
              <p className="text-gray-600">Apply knowledge through hands-on exercises and labs</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Projects</h3>
              <p className="text-gray-600">Build real-world projects with mentor guidance</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Career Ready</h3>
              <p className="text-gray-600">Graduate with industry-ready skills and portfolio</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Choose from our comprehensive course catalog and start your journey to becoming a tech professional
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('course-explore')}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Enroll Now
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
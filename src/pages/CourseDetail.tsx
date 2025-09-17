import React from 'react';
import { ArrowLeft, Clock, Users, Award, CheckCircle, Star, Calendar, BookOpen, Code, Target, Zap, Globe } from 'lucide-react';

interface CourseDetailProps {
  courseId: string | null;
  setCurrentPage: (page: string) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId, setCurrentPage }) => {
  const courseData = {
    'pcb-design': {
      title: "Printed Circuit Board (PCB) Design",
      subtitle: "Master Professional PCB Design and Manufacturing",
      description: "Learn comprehensive PCB design from concept to manufacturing with industry-standard tools and techniques. This course covers everything from schematic design to advanced routing techniques.",
      duration: "8-12 weeks",
      level: "Intermediate",
      students: "150+",
      rating: 4.8,
      price: "₹15,000",
      color: "blue",
      image: "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic electronics knowledge",
        "Understanding of circuit analysis",
        "Familiarity with electronic components"
      ],
      curriculum: [
        {
          module: "Module 1: PCB Design Fundamentals",
          topics: ["Introduction to PCB design", "Design rules and constraints", "Layer stack-up planning", "Component placement strategies"]
        },
        {
          module: "Module 2: Schematic Design",
          topics: ["Schematic capture techniques", "Component libraries", "Design rule checks", "Bill of materials generation"]
        },
        {
          module: "Module 3: Layout and Routing",
          topics: ["Manual and auto-routing", "Signal integrity considerations", "Power and ground planes", "Via placement and sizing"]
        },
        {
          module: "Module 4: Manufacturing and Testing",
          topics: ["Gerber file generation", "Manufacturing processes", "Assembly considerations", "Testing and validation"]
        }
      ],
      tools: ["Altium Designer", "KiCad", "Eagle CAD", "Proteus"],
      projects: [
        "LED Matrix Display Controller",
        "Arduino Shield Design",
        "Power Supply PCB",
        "IoT Sensor Board"
      ],
      outcomes: [
        "Design professional PCBs from scratch",
        "Understand manufacturing constraints",
        "Optimize designs for cost and performance",
        "Generate manufacturing files"
      ]
    },
    'embedded-systems': {
      title: "Embedded Systems Development",
      subtitle: "Master Microcontrollers and Real-Time Systems",
      description: "Comprehensive training in embedded systems development covering microcontrollers, real-time programming, hardware interfacing, and system design principles.",
      duration: "12-16 weeks",
      level: "Beginner to Advanced",
      students: "200+",
      rating: 4.9,
      price: "₹18,000",
      color: "green",
      image: "https://images.pexels.com/photos/442150/pexels-photo-442150.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic programming knowledge (C/C++)",
        "Understanding of digital electronics",
        "Basic knowledge of computer architecture"
      ],
      curriculum: [
        {
          module: "Module 1: Embedded Systems Fundamentals",
          topics: ["Introduction to embedded systems", "Microcontroller architecture", "Memory organization", "I/O interfacing"]
        },
        {
          module: "Module 2: Programming and Development",
          topics: ["C programming for embedded", "Assembly language basics", "Development tools and IDEs", "Debugging techniques"]
        },
        {
          module: "Module 3: Hardware Interfacing",
          topics: ["GPIO programming", "ADC/DAC interfacing", "Serial communication protocols", "Interrupt handling"]
        },
        {
          module: "Module 4: Real-Time Systems",
          topics: ["RTOS concepts", "Task scheduling", "Inter-task communication", "System optimization"]
        }
      ],
      tools: ["Arduino IDE", "STM32CubeIDE", "Keil uVision", "PlatformIO"],
      projects: [
        "Temperature Monitoring System",
        "Home Automation Controller",
        "Data Logger with SD Card",
        "Motor Control System"
      ],
      outcomes: [
        "Program microcontrollers effectively",
        "Design embedded system architectures",
        "Implement real-time applications",
        "Debug and optimize embedded code"
      ]
    },
    'iot-development': {
      title: "Internet of Things (IoT) Development",
      subtitle: "Build Connected Devices and Smart Solutions",
      description: "Learn to design and develop IoT applications, from sensor integration to cloud connectivity. Master the complete IoT development stack including hardware, firmware, and cloud services.",
      duration: "10-14 weeks",
      level: "Intermediate",
      students: "180+",
      rating: 4.7,
      price: "₹16,000",
      color: "purple",
      image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic programming skills",
        "Understanding of networking concepts",
        "Familiarity with electronics"
      ],
      curriculum: [
        {
          module: "Module 1: IoT Fundamentals",
          topics: ["IoT architecture and protocols", "Sensor technologies", "Wireless communication", "Edge computing concepts"]
        },
        {
          module: "Module 2: Hardware Development",
          topics: ["ESP32/ESP8266 programming", "Sensor interfacing", "Actuator control", "Power management"]
        },
        {
          module: "Module 3: Connectivity and Protocols",
          topics: ["WiFi and Bluetooth", "MQTT and HTTP", "LoRaWAN and cellular", "Security considerations"]
        },
        {
          module: "Module 4: Cloud Integration",
          topics: ["AWS IoT Core", "Azure IoT Hub", "Data visualization", "Remote device management"]
        }
      ],
      tools: ["Arduino IDE", "PlatformIO", "Node-RED", "AWS IoT", "ThingSpeak"],
      projects: [
        "Smart Home Monitoring System",
        "Environmental Data Logger",
        "Industrial IoT Dashboard",
        "Smart Agriculture Solution"
      ],
      outcomes: [
        "Develop end-to-end IoT solutions",
        "Implement secure device communication",
        "Design scalable IoT architectures",
        "Deploy cloud-connected devices"
      ]
    },
    'frontend-development': {
      title: "Front-End Web Development",
      subtitle: "Create Beautiful and Responsive User Interfaces",
      description: "Master modern front-end development with HTML5, CSS3, JavaScript, and popular frameworks. Learn to create responsive, interactive, and user-friendly web applications.",
      duration: "8-12 weeks",
      level: "Beginner",
      students: "250+",
      rating: 4.6,
      price: "₹12,000",
      color: "orange",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic computer skills",
        "No prior programming experience required",
        "Willingness to learn and practice"
      ],
      curriculum: [
        {
          module: "Module 1: Web Fundamentals",
          topics: ["HTML5 structure and semantics", "CSS3 styling and layouts", "Responsive design principles", "Web accessibility"]
        },
        {
          module: "Module 2: JavaScript Programming",
          topics: ["JavaScript fundamentals", "DOM manipulation", "Event handling", "Asynchronous programming"]
        },
        {
          module: "Module 3: Modern Frameworks",
          topics: ["React.js fundamentals", "Component-based architecture", "State management", "Routing and navigation"]
        },
        {
          module: "Module 4: Tools and Deployment",
          topics: ["Version control with Git", "Build tools and bundlers", "Testing frameworks", "Deployment strategies"]
        }
      ],
      tools: ["VS Code", "React", "Tailwind CSS", "Git", "Netlify"],
      projects: [
        "Personal Portfolio Website",
        "E-commerce Product Catalog",
        "Weather Dashboard App",
        "Task Management Application"
      ],
      outcomes: [
        "Build responsive web applications",
        "Master modern JavaScript frameworks",
        "Implement user-friendly interfaces",
        "Deploy applications to production"
      ]
    },
    'backend-development': {
      title: "Back-End Development",
      subtitle: "Build Robust Server-Side Applications",
      description: "Learn server-side programming, database management, API development, and cloud deployment. Master the skills needed to build scalable backend systems.",
      duration: "10-14 weeks",
      level: "Intermediate",
      students: "180+",
      rating: 4.8,
      price: "₹14,000",
      color: "red",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic programming knowledge",
        "Understanding of web technologies",
        "Familiarity with databases"
      ],
      curriculum: [
        {
          module: "Module 1: Server-Side Programming",
          topics: ["Node.js fundamentals", "Express.js framework", "RESTful API design", "Authentication and authorization"]
        },
        {
          module: "Module 2: Database Management",
          topics: ["SQL and NoSQL databases", "Database design principles", "ORM and ODM", "Data modeling"]
        },
        {
          module: "Module 3: API Development",
          topics: ["REST API best practices", "GraphQL basics", "API documentation", "Testing and validation"]
        },
        {
          module: "Module 4: Deployment and DevOps",
          topics: ["Cloud platforms", "Containerization with Docker", "CI/CD pipelines", "Monitoring and logging"]
        }
      ],
      tools: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Docker"],
      projects: [
        "RESTful API for E-commerce",
        "User Authentication System",
        "Real-time Chat Application",
        "Content Management System"
      ],
      outcomes: [
        "Develop scalable backend systems",
        "Design and implement APIs",
        "Manage databases effectively",
        "Deploy applications to cloud platforms"
      ]
    },
    'fullstack-development': {
      title: "Full Stack Web Development",
      subtitle: "Complete End-to-End Web Development",
      description: "Master both front-end and back-end development to become a complete full-stack developer. Learn to build modern web applications from database to user interface.",
      duration: "16-20 weeks",
      level: "Intermediate to Advanced",
      students: "120+",
      rating: 4.9,
      price: "₹22,000",
      color: "indigo",
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic programming knowledge",
        "Understanding of web technologies",
        "Commitment to intensive learning"
      ],
      curriculum: [
        {
          module: "Module 1: Frontend Mastery",
          topics: ["Advanced React.js", "State management with Redux", "Modern CSS frameworks", "Progressive Web Apps"]
        },
        {
          module: "Module 2: Backend Development",
          topics: ["Node.js and Express.js", "Database design and management", "API development", "Authentication systems"]
        },
        {
          module: "Module 3: Integration and Testing",
          topics: ["Frontend-backend integration", "Testing strategies", "Performance optimization", "Security best practices"]
        },
        {
          module: "Module 4: Deployment and DevOps",
          topics: ["Cloud deployment", "CI/CD pipelines", "Monitoring and analytics", "Scaling applications"]
        }
      ],
      tools: ["React", "Node.js", "MongoDB", "Express.js", "AWS"],
      projects: [
        "Social Media Platform",
        "E-learning Management System",
        "Real-time Collaboration Tool",
        "E-commerce Marketplace"
      ],
      outcomes: [
        "Build complete web applications",
        "Master full-stack architecture",
        "Implement complex features",
        "Deploy production-ready applications"
      ]
    },
    'cloud-computing': {
      title: "Cloud Computing",
      subtitle: "Master Cloud Platforms and DevOps",
      description: "Learn cloud computing fundamentals, AWS services, deployment strategies, and DevOps practices. Gain hands-on experience with modern cloud technologies.",
      duration: "8-12 weeks",
      level: "Intermediate",
      students: "100+",
      rating: 4.7,
      price: "₹16,000",
      color: "teal",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      prerequisites: [
        "Basic understanding of web technologies",
        "Familiarity with command line",
        "Basic networking knowledge"
      ],
      curriculum: [
        {
          module: "Module 1: Cloud Fundamentals",
          topics: ["Cloud computing concepts", "Service models (IaaS, PaaS, SaaS)", "AWS core services", "Cloud security basics"]
        },
        {
          module: "Module 2: Infrastructure as Code",
          topics: ["AWS CloudFormation", "Terraform basics", "Infrastructure automation", "Configuration management"]
        },
        {
          module: "Module 3: Containerization and Orchestration",
          topics: ["Docker fundamentals", "Kubernetes basics", "Container orchestration", "Microservices architecture"]
        },
        {
          module: "Module 4: DevOps and Monitoring",
          topics: ["CI/CD pipelines", "Monitoring and logging", "Performance optimization", "Cost management"]
        }
      ],
      tools: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      projects: [
        "Scalable Web Application Deployment",
        "Containerized Microservices",
        "CI/CD Pipeline Implementation",
        "Cloud Infrastructure Automation"
      ],
      outcomes: [
        "Deploy applications on cloud platforms",
        "Implement DevOps best practices",
        "Manage cloud infrastructure",
        "Optimize costs and performance"
      ]
    }
  };

  const course = courseId ? courseData[courseId as keyof typeof courseData] : null;

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Course Not Found</h1>
          <button 
            onClick={() => setCurrentPage('courses')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "from-blue-500 to-blue-600 bg-blue-100 text-blue-600",
      green: "from-green-500 to-green-600 bg-green-100 text-green-600",
      purple: "from-purple-500 to-purple-600 bg-purple-100 text-purple-600",
      orange: "from-orange-500 to-orange-600 bg-orange-100 text-orange-600",
      red: "from-red-500 to-red-600 bg-red-100 text-red-600",
      indigo: "from-indigo-500 to-indigo-600 bg-indigo-100 text-indigo-600",
      teal: "from-teal-500 to-teal-600 bg-teal-100 text-teal-600"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const colors = getColorClasses(course.color);
  const [bgGradient, iconBg, textColor] = colors.split(' ');

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button 
            onClick={() => setCurrentPage('courses')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Courses</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${bgGradient} text-white py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {course.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-6">
                {course.subtitle}
              </p>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                {course.description}
              </p>
              
              {/* Course Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/10 p-4 rounded-lg text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm font-medium">{course.duration}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg text-center">
                  <Users className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm font-medium">{course.students}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg text-center">
                  <Award className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm font-medium">{course.level}</div>
                </div>
                <div className="bg-white/10 p-4 rounded-lg text-center">
                  <Star className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm font-medium">{course.rating}/5</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setCurrentPage('course-explore')}
                  className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Enroll Now - {course.price}
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                  Download Syllabus
                </button>
              </div>
            </div>

            <div className="relative">
              <img
                src={course.image}
                alt={course.title}
                className="rounded-xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-black/20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Prerequisites */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Prerequisites</h2>
              <div className="space-y-3">
                {course.prerequisites.map((prereq, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{prereq}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Tools & Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {course.tools.map((tool, index) => (
                  <span key={index} className={`${iconBg} ${textColor} px-3 py-1 rounded-full text-sm font-medium`}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Outcomes</h2>
              <div className="space-y-3">
                {course.outcomes.slice(0, 3).map((outcome, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Target className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Curriculum</h2>
            <p className="text-xl text-gray-600">Comprehensive modules designed for progressive learning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {course.curriculum.map((module, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className={`${iconBg} w-10 h-10 rounded-lg flex items-center justify-center mr-4`}>
                    <BookOpen className={`h-5 w-5 ${textColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{module.module}</h3>
                </div>
                <ul className="space-y-2">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-600">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Hands-On Projects</h2>
            <p className="text-xl text-gray-600">Build real-world applications to strengthen your portfolio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {course.projects.map((project, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300">
                <div className={`${iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Code className={`h-6 w-6 ${textColor}`} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{project}</h3>
                <p className="text-sm text-gray-600">Practical implementation of course concepts</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 bg-gradient-to-r ${bgGradient} text-white`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join our comprehensive {course.title.toLowerCase()} program and transform your career
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('course-explore')}
              className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Enroll Now - {course.price}
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
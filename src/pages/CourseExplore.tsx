import React from 'react';
import { Calendar, Award, BookOpen, Users, DollarSign, Clock, CheckCircle, Star } from 'lucide-react';

const CourseExplore: React.FC = () => {
  const inplantPrograms = [
    {
      duration: "5 Days",
      title: "Quick Start Program",
      description: "Perfect introduction to get hands-on experience with basic concepts",
      features: ["Basic project work", "Certificate of participation", "Practical labs", "Industry exposure"],
      ideal: "Beginners and students looking for quick exposure"
    },
    {
      duration: "10 Days",
      title: "Intensive Training",
      description: "Deep dive into core concepts with comprehensive practical sessions",
      features: ["Mini project development", "Advanced practical sessions", "Industry mentor sessions", "Certificate of completion"],
      ideal: "Students wanting thorough understanding"
    },
    {
      duration: "15 Days",
      title: "Professional Program",
      description: "Comprehensive training with real-world project experience",
      features: ["Complete project cycle", "Professional certificate", "Industry connections", "Portfolio development"],
      ideal: "Students preparing for careers"
    },
    {
      duration: "1 Month",
      title: "Complete Mastery",
      description: "Extensive training covering all aspects of the chosen domain",
      features: ["Multiple projects", "Advanced certifications", "Job readiness training", "Interview preparation"],
      ideal: "Career switchers and serious learners"
    },
    {
      duration: "2 Months",
      title: "Expert Level",
      description: "Master-level training with specialization and advanced topics",
      features: ["Specialized projects", "Expert-level certification", "Industry partnerships", "Job placement support"],
      ideal: "Advanced learners and professionals"
    }
  ];

  const internshipBenefits = [
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "6 Months Training",
      description: "Comprehensive skill development in your chosen domain"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "1 Year Internship",
      description: "Real project work with industry professionals"
    },
    {
      icon: <DollarSign className="h-6 w-6" />,
      title: "Stipend Provided",
      description: "Financial support during your internship period"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Experience Certificate",
      description: "Industry-recognized certificate upon completion"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      course: "Embedded Systems",
      duration: "2 Months",
      rating: 5,
      comment: "The hands-on approach at EMBOSYS completely transformed my understanding of embedded systems. The projects were challenging and rewarding.",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Arjun Patel",
      course: "IoT Development",
      duration: "1 Month",
      rating: 5,
      comment: "Excellent training program with real-world applications. The mentors are incredibly knowledgeable and supportive.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Sneha Reddy",
      course: "Full Stack Development",
      duration: "Internship Program",
      rating: 5,
      comment: "The internship program gave me invaluable industry experience. I felt confident and well-prepared for my career.",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Training Programs & Internships
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Choose from flexible inplant training options or join our comprehensive internship program for real-world experience.
            </p>
          </div>
        </div>
      </section>

      {/* Inplant Training Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Inplant Training Options
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Flexible duration programs designed to fit your schedule and learning goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {inplantPrograms.map((program, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full inline-block font-semibold text-lg mb-3">
                    {program.duration}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-gray-600">{program.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {program.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Ideal For:</h4>
                  <p className="text-gray-600 text-sm">{program.ideal}</p>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                  Choose This Program
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Program Section */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Internship Program
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A comprehensive 18-month program combining intensive training with real-world work experience
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Program Structure</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <BookOpen className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phase 1: Training (6 Months)</h4>
                      <p className="text-gray-600">Intensive skill development in your chosen domain with hands-on projects and mentorship.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phase 2: Internship (12 Months)</h4>
                      <p className="text-gray-600">Work on real projects with our industry partners while receiving stipend and continuous mentoring.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Award className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Certification & Placement</h4>
                      <p className="text-gray-600">Receive industry-recognized certificates and job placement assistance upon completion.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {internshipBenefits.map((benefit, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                    <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="text-orange-600">{benefit.icon}</div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 transform hover:scale-105">
                  Apply for Internship
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps to start your learning journey with EMBOSYS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Choose Program</h3>
              <p className="text-gray-600">Select the training duration or internship program that fits your goals</p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Apply Online</h3>
              <p className="text-gray-600">Submit your application with your preferred domain and schedule</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Learning</h3>
              <p className="text-gray-600">Begin your hands-on training with expert mentors and real projects</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Certified</h3>
              <p className="text-gray-600">Complete your program and receive industry-recognized certification</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Students Say
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from students who transformed their careers with EMBOSYS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.comment}"
                </p>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.course} - {testimonial.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of students who have transformed their careers through our comprehensive training programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Apply Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseExplore;
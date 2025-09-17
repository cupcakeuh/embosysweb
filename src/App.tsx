import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import CourseExplore from './pages/CourseExplore';
import CourseDetail from './pages/CourseDetail';
import Login from './pages/Login';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'courses':
        return <Courses setCurrentPage={setCurrentPage} setSelectedCourse={setSelectedCourse} />;
      case 'course-explore':
        return <CourseExplore />;
      case 'course-detail':
        return <CourseDetail courseId={selectedCourse} setCurrentPage={setCurrentPage} />;
      case 'login':
        return <Login />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="min-h-screen">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
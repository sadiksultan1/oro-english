import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, BarChart } from 'lucide-react';
import { COURSES } from '../constants';

const Courses: React.FC = () => {
  const navigate = useNavigate();

  const handleBuyNow = (courseId: string) => {
    // Navigate to payment page with pre-selected course
    navigate('/payment', { state: { courseId } });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Premium Courses</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the perfect course for your skill level. From beginners to advanced business English.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {course.level}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">{course.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BarChart className="h-4 w-4" />
                    <span>{course.level}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-indigo-700">${course.price}</span>
                  <button 
                    onClick={() => handleBuyNow(course.id)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;

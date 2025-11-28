import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Award, Users, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <img 
            src="https://picsum.photos/seed/study/1920/1080" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Master English with Confidence
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mb-10">
            Join thousands of students achieving fluency through our structured video courses, expert tutors, and flexible learning paths.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/courses" 
              className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-lg shadow-lg hover:bg-indigo-50 transition-transform transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Browse Courses <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-indigo-900 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Why Choose Us?</h2>
            <p className="text-slate-600 mt-2">We provide the tools you need to succeed.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <PlayCircle className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Video Lessons</h3>
              <p className="text-slate-600">High-quality HD video lessons you can watch anytime, anywhere, on any device.</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Certified Tutors</h3>
              <p className="text-slate-600">Learn from certified professionals with years of experience in teaching English.</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-slate-600">Join a supportive community of learners to practice and grow together.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


import React from 'react';
import { Link } from 'react-router-dom';
import { MEETINGS } from '../constants';
import { MapPin, Calendar, Clock, ChevronRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Community meeting" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-purple-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              You’re Welcome to Be Part of Our Community
            </h1>
            <p className="text-lg md:text-xl text-purple-50 mb-8 font-light">
              Life gets busy. Sometimes all we need is a moment of encouragement and a community that cares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/register" 
                className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-orange-500/30 transition-all transform hover:-translate-y-1"
              >
                Join Our Group <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <a 
                href="#meetings" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-full font-bold text-lg transition-all"
              >
                View Meetings
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-purple-600 font-bold tracking-widest uppercase text-sm mb-4 block">We're Here For You</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
            Our Community Social Support Groups offer a warm space to talk, connect, ask questions, and find hope.
          </h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Weekly Meetings List */}
      <section id="meetings" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Weekly Support Group Meetings</h2>
            <p className="text-slate-500 mt-4">Find a group near you or join us virtually.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEETINGS.map((meeting, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{meeting.location}</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-slate-600">
                    <Calendar className="w-5 h-5 mr-3 text-teal-500" />
                    <span>{meeting.day}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Clock className="w-5 h-5 mr-3 text-orange-500" />
                    <span>{meeting.time}</span>
                  </div>
                </div>
                <Link 
                  to="/register" 
                  className="mt-8 inline-flex items-center text-purple-600 font-bold hover:text-purple-700"
                >
                  Register Now <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="py-24 bg-gradient-to-br from-purple-700 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white p-8 inline-block rounded-[3rem] shadow-2xl mb-10 transform hover:scale-105 transition-transform">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=https://community-social-support.app/#/register&color=6B21A8" 
              alt="Scan to Register" 
              className="w-48 h-48 md:w-60 md:h-60"
            />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Scan to Register</h2>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto font-light leading-relaxed">
            Scan the QR Code to Register, Confirm Meeting Location, or Join Online. 
            We can't wait to meet you!
          </p>
          <div className="mt-12">
            <Link 
              to="/register" 
              className="inline-flex items-center px-8 py-4 bg-teal-400 hover:bg-teal-500 text-slate-900 rounded-full font-bold text-lg transition-all"
            >
              Manual Registration
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

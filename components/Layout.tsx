
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SOCIAL_LINKS } from '../constants';
import { Menu, X, Shield } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                CSSG
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}>
                Home
              </Link>
              <Link to="/register" className={`text-sm font-medium transition-colors ${location.pathname === '/register' ? 'text-purple-600' : 'text-gray-600 hover:text-purple-600'}`}>
                Registration
              </Link>
              <Link 
                to="/register" 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-purple-600 hover:bg-purple-700 transition-all transform hover:scale-105"
              >
                Join Now
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-purple-600"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600">Home</Link>
            <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600">Registration</Link>
            <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600">Admin Panel</Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-8">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Community Social Support Groups</h3>
              <p className="text-slate-400 max-w-md mx-auto">Providing a warm space to talk, connect, and find hope together.</p>
            </div>

            <div className="flex space-x-6">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href} 
                  className="p-2 bg-slate-800 rounded-full hover:bg-purple-600 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-800 w-full flex flex-col items-center gap-4">
              <p className="text-sm text-slate-500">
                &copy; 2025 My Life With Jesus 3 — All rights reserved.
              </p>
              <Link to="/admin" className="text-slate-700 hover:text-slate-500 flex items-center text-xs transition-colors">
                <Shield className="w-3 h-3 mr-1" /> Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

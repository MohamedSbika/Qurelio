import React from 'react';
import { Link } from 'react-router-dom';

// Placeholder for social icons
const SocialIcon = ({ children }) => (
    <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {/* Column 1: Brand */}
            <div>
                <h3 className="text-xl font-bold mb-4">ISO Excellence</h3>
                <p className="text-gray-400 text-sm">
                    Simplifying compliance, empowering growth.
                </p>
            </div>
            {/* Column 2: Quick Links */}
            <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                    <li><a href="/#features" className="text-sm text-gray-400 hover:text-white">Features</a></li>
                    <li><a href="/#about" className="text-sm text-gray-400 hover:text-white">About Us</a></li>
                    <li><Link to="/signin" className="text-sm text-gray-400 hover:text-white">Sign In</Link></li>
                </ul>
            </div>
            {/* Column 3: Socials */}
            <div>
                <h4 className="font-semibold mb-4">Follow Us</h4>
                <div className="flex justify-center md:justify-start space-x-4">
                    <SocialIcon>
                        {/* Replace with actual Icon: e.g. LinkedIn */}
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </SocialIcon>
                    <SocialIcon>
                         {/* Replace with actual Icon: e.g. Twitter */}
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.793 4.649-.65.177-1.353.23-2.064.195.498 1.956 2.238 3.253 4.2 3.284-1.832 1.444-4.145 2.285-6.66 2.135.53.34 1.163.535 1.825.535 4.885 0 8.01-4.04 7.475-8.207 1.091-.785 1.956-1.786 2.45-2.923z"/></svg>
                    </SocialIcon>
                </div>
            </div>
        </div>
        <div className="mt-10 pt-6 border-t border-blue-800/50 text-center text-sm text-gray-400">
            <p>© {new Date().getFullYear()} ISO Excellence. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
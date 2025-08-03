import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Our Mission</h2>
            <p className="text-lg text-gray-300 mb-6">
              Our mission is to demystify and simplify ISO certification for businesses worldwide. We believe that achieving compliance should be a catalyst for growth, not a barrier.
            </p>
            <ul className="space-y-3">
                <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>Tailored solutions for ISO 9001, ISO 27001, and more.</span>
                </li>
                <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>Guidance from industry experts with decades of experience.</span>
                </li>
                <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span>A commitment to your long-term success and continuous improvement.</span>
                </li>
            </ul>
          </motion.div>
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <div className="relative p-2 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
                <img
                  src="https://img.freepik.com/vecteurs-premium/controle-qualite-aux-normes-iso-main-robotique-touchant-interface-numerique_127544-261.jpg?w=826"
                  alt="ISO Standards"
                  className="w-full h-auto object-cover rounded-xl"
                />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
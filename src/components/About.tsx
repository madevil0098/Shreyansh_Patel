import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold mb-4">About Me</h2>
        <div className="w-20 h-1 bg-blue-500 mx-auto" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-black/30 backdrop-blur-lg rounded-lg p-8 shadow-xl max-w-3xl mx-auto"
      >
        <p className="text-lg leading-relaxed mb-6">
        I am a B.Tech student specializing in Artificial Intelligence at Sage University Indore, with a strong interest in AI/ML, web development, and data analysis. I have hands-on experience with React.js, Node.js, OpenCV, Scikit-learn, and Oracle Fusion ERP, along with a solid understanding of machine learning algorithms and exploratory data analysis (EDA)..
        </p>
        <p className="text-lg leading-relaxed mb-6">
         Currently, I am working as an Oracle Technical Consultant Intern at Consster, where I develop SQL queries, integrate REST APIs, and build reports within Oracle Fusion ERP for P2P, AR, and AP modules. Previously, I worked as a Data Science Intern at CodeSoft, gaining hands-on experience in Python, data analysis, and building real-world projects.
        </p>
        <p className="text-lg leading-relaxed">
          My goal is to bridge the gap between technology and impactful real-world applications. 
          With a strong technical foundation and a drive for innovation, I aim to contribute 
          meaningfully to the advancement of AI and related fields.
        </p>
      </motion.div>
    </div>
  );
};

export default About;
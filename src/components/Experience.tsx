import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Brain, Code, Database } from 'lucide-react';
import SectionTitle from './SectionTitle';

const experiences = [
  {
    company: 'Consster',
    position: 'Oracle Technical Consultant Intern',
    period: '2025 - Present',
    description: 'Developing and optimizing complex SQL and PL/SQL queries within Oracle Fusion ERP for P2P, AR, and AP modules. Building BI Publisher and OTBI reports, integrating REST APIs, and performing data validation and reconciliation. Focused on improving reporting efficiency, query performance, and business insights through ERP data analytics.',
    icon: Database,
  },
  {
    company: 'CodeSoft',
    position: 'Data Science Intern',
    period: 'September 2024 - December 2024',
    description: 'Built a student grade tracking system using Python, Tkinter, and SQLite. Applied data analysis, visualization, and statistical techniques to generate performance insights and automate reporting processes.',
    icon: Brain,
  },
  {
    company: 'Self / Freelance',
    position: 'Python Developer',
    period: '2024 - Present',
    description: 'Developing AI/ML and data-driven applications using Python, including machine learning models, automation scripts, and computer vision projects. Worked with libraries like Pandas, NumPy, Scikit-learn, OpenCV, and TensorFlow to build scalable and efficient solutions.',
    icon: Code,
  }
];

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionTitle title="Experience" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-500/30" />

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`flex items-center ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                <div className="bg-black/30 backdrop-blur-lg rounded-lg p-6 shadow-xl">
                  <h3 className="text-xl font-semibold text-blue-400">{exp.position}</h3>
                  <p className="text-lg font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-400 mb-2">{exp.period}</p>
                  <p className="text-gray-300">{exp.description}</p>
                </div>
              </div>

              {/* Icon */}
              <div className="relative z-10">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <exp.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Empty space for alignment */}
              <div className="w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
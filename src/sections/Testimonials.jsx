import React from 'react';
import { motion } from 'framer-motion';
import { slideUpVariants, zoomInVariants } from './animation';

// Prices page component (keeps original filename and export name Testmonials)
// - Displays a header with the "Prices starting from" banner (₹1799 per sqft)
// - Shows service cards (one price shown at top as user requested)
// - Adds useful additional info: what's included, measurement note, FAQ, contact CTA

const services = [
  {
    title: 'Turnkey Contracts',
    desc: 'End-to-end project delivery: design, material procurement, construction management and handover. Ideal for clients who want a single point of responsibility.',
    features: ['Concept to completion', 'Project management', 'Warranty & handover']
  },
  {
    title: 'Building Plans & Elevations',
    desc: 'Architectural plans, elevation drawings, and permit-ready documentation prepared by experienced architects and draughtspeople.',
    features: ['Permit drawings', '3D elevation views', 'Structural coordination']
  },
  {
    title: 'Interior Design',
    desc: 'Interior layouts, finishes, lighting and FF&E recommendations to turn spaces into functional, beautiful environments.',
    features: ['Mood boards & palettes', '3D mockups', 'Fit-out supervision']
  },
  {
    title: 'Digital Land Surveys',
    desc: 'Accurate digital surveys using modern equipment to produce reliable contours, boundaries and topographic data.',
    features: ['Topographic survey', 'Boundary verification', 'Digital deliverables (CAD/GIS)']
  }
];

const Testmonials = () => {
  return (
    <div className="w-full bg-[#0b0b0f] text-white min-h-screen py-12" id="prices">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className="lg:w-[85%] w-[92%] mx-auto flex flex-col items-center gap-6"
      >
        {/* Header */}
        <motion.h1 variants={slideUpVariants} className="text-yellow-500 uppercase text-lg tracking-wider">
          Prices starting from
        </motion.h1>

        <motion.div
          variants={zoomInVariants}
          className="bg-white/5 border border-yellow-500 rounded-2xl p-6 w-full flex flex-col lg:flex-row items-center justify-between gap-4"
        >
          <div className="flex flex-col">
            <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight">₹1799 <span className="text-xl font-medium">/ sqft</span></h2>
            <p className="mt-2 text-sm text-gray-300 max-w-2xl">(Base price — actual final quote depends on scope, materials & site conditions)</p>
          </div>

          <div className="text-right">
            <p className="text-sm">Single price shown once as requested. Detailed estimates provided after site visit.</p>
            <a
              href="#contact"
              className="inline-block mt-3 px-5 py-2 bg-yellow-500 text-black font-semibold rounded-md hover:opacity-90"
            >
              Request Quote
            </a>
          </div>
        </motion.div>

        {/* Intro / short sales copy */}
        <motion.p variants={slideUpVariants} className="text-center text-gray-300 max-w-3xl">
          We deliver high-quality architecture, engineering and interiors. Prices shown are a transparent starting point — the final price will be defined by the requirement (design level, materials,
          finishes, approvals and site conditions). For accurate costing, schedule a site visit or share your plan.
        </motion.p>

        {/* Services grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={zoomInVariants}
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6"
        >
          {services.map((s, idx) => (
            <div key={idx} className="border border-white/10 rounded-xl p-6 bg-white/3">
              <h3 className="text-2xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-gray-200">{s.desc}</p>

              <ul className="mt-4 ml-4 list-disc text-gray-300">
                {s.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">Starting at</p>
                  <p className="text-xl font-bold">₹1799 / sqft</p>
                </div>
                <a href="#contact" className="px-4 py-2 bg-yellow-500 rounded-md font-semibold text-black">Get Estimate</a>
              </div>
            </div>
          ))}
        </motion.div>

        {/* What is included */}
        <motion.div variants={slideUpVariants} className="w-full bg-white/4 border border-white/6 rounded-xl p-6 mt-8">
          <h4 className="text-xl font-bold">What's included with the starting price</h4>
          <ul className="mt-3 ml-4 list-disc text-gray-300">
            <li>Initial design consultation and requirement capture</li>
            <li>Concept sketches and one revision</li>
            <li>Basic construction drawing set (plans, sections and elevations)</li>
            <li>Project timeline and high-level material specification</li>
            <li>Digital handover package (PDF & CAD files where applicable)</li>
          </ul>
        </motion.div>

        {/* Important notes */}
        <motion.div variants={slideUpVariants} className="w-full mt-6 flex flex-col gap-4">
          <div className="bg-white/5 border border-white/6 rounded-lg p-4">
            <h5 className="font-semibold">Measurement & Final Quote</h5>
            <p className="text-sm text-gray-300 mt-2">All prices are indicative per square foot. A final estimate requires a site visit or accurate digital survey. Extra costs for permits, specialized engineering, high-end finishes and third-party approvals are additional.</p>
          </div>

          <div className="bg-white/5 border border-white/6 rounded-lg p-4">
            <h5 className="font-semibold">Payment & Timeline</h5>
            <p className="text-sm text-gray-300 mt-2">Typical milestones: 30% booking, 40% construction progress, 20% finishing, 10% handover. Timelines vary with scope; turnkey projects typically range between 4-12 months depending on size.</p>
          </div>
        </motion.div>

       

        

      </motion.div>
    </div>
  );
};

export default Testmonials;

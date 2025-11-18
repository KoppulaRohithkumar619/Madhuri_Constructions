import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { animateScroll as scroll } from 'react-scroll';

const Footer = () => {
    const scrollToTop = () => {
        scroll.scrollToTop();
    };

    return (
        <footer className='bg-gray-900 text-white py-6 relative'>
            <div className='container mx-auto flex flex-col md:flex-row justify-between items-center'>
                {/* Brand */}
                <h1 className='text-xl md:text-2xl font-bold'>
                    Madhuri <span className='text-yellow-500 italic'>Constructions</span>
                </h1>
                
                {/* Links */}
                <div className='flex gap-6 mt-4 md:mt-0'>
                    <a
                        href='Madhuriconstructions04@gmail.com'
                        className='hover:text-yellow-500 transition-colors duration-300'
                    >
                        <FaEnvelope size={24} />
                    </a>
                </div>

                {/* Copyright */}
                <p className='text-sm mt-4 md:mt-0'>
                    &copy; {new Date().getFullYear()} Madhuri Constructions. All rights reserved.
                </p>
            </div>

            {/* Scroll to Top Button */}
            <button
                onClick={scrollToTop}
                className='fixed bottom-8 right-8 bg-yellow-500 text-black p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors duration-300'
                aria-label='Scroll to top'
            >
                <FaArrowUp size={20} />
            </button>
        </footer>
    );
};

export default Footer;

// Contact.jsx (React -> POST to your server)
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { slideUpVariants, zoomInVariants } from './animation';

// const Contact = () => {
//   const [form, setForm] = useState({ fullname: '', email: '', mobile: '', message: '' });
//   const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus('sending');
//     try {
//       const res = await fetch('/api/contact', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(form),
//       });
//       if (res.ok) {
//         setForm({ fullname: '', email: '', mobile: '', message: '' });
//         setStatus('success');
//       } else {
//         const data = await res.json();
//         console.error('Mail send failed:', data);
//         setStatus('error');
//       }
//     } catch (err) {
//       console.error(err);
//       setStatus('error');
//     }
//     setTimeout(() => setStatus(null), 4000);
//   };

//   return (
//     <div id='contact' className='bg-white w-full'>
//       <div className='lg:w-[80%] w-[90%] m-auto py-[60px] flex lg:flex-row flex-col justify-between items-start gap-[50px]'>
//         <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants}
//           className='lg:w-[60%] w-full flex flex-col justify-center items-start gap-6'>
//           <motion.h1 variants={slideUpVariants} className='uppercase text-yellow-500 text-2xl'>Contact Us</motion.h1>
//           <motion.h1 variants={slideUpVariants} className='text-5xl font-bold text-black uppercase'>Reach Us For Any Query</motion.h1>
//           <div className='w-[120px] h-[6px] bg-yellow-500'></div>
//         </motion.div>

//         <motion.div initial='hidden' whileInView='visible' variants={slideUpVariants}
//           className='lg:w-[40%] w-full flex flex-col justify-center items-start gap-6'>
//           <motion.form variants={zoomInVariants} onSubmit={handleSubmit}
//             className='flex flex-col justify-center items-start gap-4 w-full'>
//             <input name="fullname" value={form.fullname} onChange={handleChange} type='text' placeholder='Enter FullName' required className='px-6 py-3 border-[2px] border-black w-full text-black rounded-lg' />
//             <input name="email" value={form.email} onChange={handleChange} type='email' placeholder='Enter Email' required className='px-6 py-3 border-[2px] border-black w-full text-black rounded-lg' />
//             <input name="mobile" value={form.mobile} onChange={handleChange} type='tel' placeholder='Enter Mobile Number' required className='px-6 py-3 border-[2px] border-black w-full text-black rounded-lg' />
//             <textarea name="message" value={form.message} onChange={handleChange} rows='4' placeholder='Your Message' required className='px-6 py-3 border-[2px] border-black w-full text-black rounded-lg' />
//             <motion.button variants={zoomInVariants} type="submit" className='bg-yellow-500 hover:bg-black text-black hover:text-white font-bold py-4 px-6 rounded-lg w-full'>
//               {status === 'sending' ? 'SENDING...' : 'SUBMIT'}
//             </motion.button>

//             {status === 'success' && <p className="text-green-600 mt-2">Message sent — we will contact you soon.</p>}
//             {status === 'error' && <p className="text-red-600 mt-2">Something went wrong. Try again later.</p>}
//           </motion.form>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Contact;

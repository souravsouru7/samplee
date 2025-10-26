import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero3 = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = 'Welcome to Elegance';
  const typingSpeed = 100; // milliseconds per character
  const deletingSpeed = 50; // faster deletion
  const pauseTime = 2000; // pause at full text before deleting

  useEffect(() => {
    let timeout;

    const animateText = () => {
      if (!isDeleting && displayedText.length < fullText.length) {
        // Typing forward
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
        timeout = setTimeout(animateText, typingSpeed);
      } else if (!isDeleting && displayedText.length === fullText.length) {
        // Pause before deleting
        timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayedText.length > 0) {
        // Deleting backwards
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
        timeout = setTimeout(animateText, deletingSpeed);
      } else if (isDeleting && displayedText.length === 0) {
        // Start typing again
        setIsDeleting(false);
        timeout = setTimeout(animateText, 500);
      }
    };

    timeout = setTimeout(animateText, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/backgorudn.jpg')`,
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Vertical Sidebar Text - Left Corner */}
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20"
      >
        <div
          className="font-oswald text-white uppercase whitespace-nowrap"
          style={{
            fontSize: '7vw',
            fontWeight: 900,
            letterSpacing: '0.2em',
            transform: 'rotate(-90deg)',
            transformOrigin: 'center center',
          }}
        >
          WELCOME
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-5xl text-center">
          {/* Headline - Typewriter Animation */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-montserrat text-6xl font-bold text-white sm:text-7xl md:text-8xl lg:text-9xl relative min-h-[1.2em]"
            style={{
              textShadow: '0 0 40px rgba(255, 255, 255, 0.15), 0 0 80px rgba(255, 255, 255, 0.1)'
            }}
          >
            {displayedText}
          </motion.h1>
          
          {/* Supporting Text - Slides in from Right */}
          <motion.p
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6 font-montserrat text-xl text-white/90 sm:text-2xl md:text-3xl"
          >
            Experience sophistication in every detail
          </motion.p>

          {/* Buttons - Slides in from Left */}
          <motion.div
            initial={{ opacity: 0, x: -200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button className="rounded-full bg-white px-8 py-4 font-montserrat text-lg font-semibold text-black transition-all hover:bg-white/90 hover:scale-105">
              Discover More
            </button>
            <button className="rounded-full border-2 border-white px-8 py-4 font-montserrat text-lg font-semibold text-white transition-all hover:bg-white hover:text-black hover:scale-105">
              Get Started
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-8 rounded-full border-2 border-white/50 p-2"
        >
          <motion.div className="h-2 w-2 rounded-full bg-white/50 mx-auto" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero3;
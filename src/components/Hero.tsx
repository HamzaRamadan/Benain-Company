// import { motion } from 'framer-motion';
// import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react';
// import { useTranslation } from 'react-i18next';

// const Hero = () => {
//   const { t, i18n } = useTranslation();
//   const isRTL = i18n.language === 'ar';

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
//   };

//   return (
//     <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
//       {/* Background Image with Zoom Effect */}
//       <motion.div 
//         initial={{ scale: 1.1 }}
//         animate={{ scale: 1 }}
//         transition={{ duration: 10, ease: "linear" }}
//         className="absolute inset-0 z-0" 
//         style={{ 
//           backgroundImage: "url('images/5927257720241637507.jpg')", 
//           backgroundSize: 'cover', 
//           backgroundPosition: 'center' 
//         }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
//       </motion.div>

//       <motion.div 
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white"
//       >
//         <motion.div variants={itemVariants} className="mb-4 inline-block">
//           <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide uppercase">
//             {i18n.language === 'ar' ? 'مستقبل الحياة العصرية' : 'The Future of Modern Living'}
//           </span>
//         </motion.div>

// <motion.h1 variants={itemVariants} className="space-y-5">
//   <div className="text-3xl md:text-7xl font-bold">
//     {t('hero.title_1')}
//   </div>

//   <div className="text-5xl md:text-7xl font-bold">
//     {t('hero.title_2')}
//   </div>
// </motion.h1>

//         <motion.p variants={itemVariants} className="text-lg md:text-2xl mt-5 mb-10 max-w-3xl mx-auto text-gray-300 leading-relaxed">
//           {t('hero.subtitle')}
//         </motion.p>

//         <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <motion.a 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             href="#projects" 
//             className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/30 min-w-[200px]"
//           >
//             {t('hero.explore')} {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
//           </motion.a>
          
//           <motion.a 
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             href="#contact" 
//             className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 min-w-[200px]"
//           >
//             <PlayCircle className="w-5 h-5" />
//             {t('hero.contact_us')}
//           </motion.a>
//         </motion.div>
//       </motion.div>

//       {/* Animated Scroll Indicator */}
//       <motion.div 
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1, y: [0, 10, 0] }}
//         transition={{ delay: 2, duration: 2, repeat: Infinity }}
//         className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
//       >
//         <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
//           <motion.div 
//             animate={{ y: [0, 12, 0] }}
//             transition={{ duration: 1.5, repeat: Infinity }}
//             className="w-1 h-2 bg-white rounded-full"
//           />
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Hero;


import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, PlayCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const images = [
    "images/5927257720241637507.jpg",
    "images/slider2.jpg",
    "images/5927257720241637507.jpg"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div id="home" className="relative h-screen flex items-center justify-center overflow-hidden">

      {/* ====== Background Slider ====== */}
      {images.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === i ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </motion.div>
      ))}

      {/* ====== Content ====== */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white"
      >
        <motion.div variants={itemVariants} className="mb-4 inline-block">
          <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide uppercase">
            {isRTL ? 'مستقبل الحياة العصرية' : 'The Future of Modern Living'}
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="space-y-5">
          <div className="text-3xl md:text-7xl font-bold">
            {t('hero.title_1')}
          </div>

          <div className="text-5xl md:text-7xl font-bold">
            {t('hero.title_2')}
          </div>
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-2xl mt-5 mb-10 max-w-3xl mx-auto text-gray-300 leading-relaxed">
          {t('hero.subtitle')}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects" 
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-600/30 min-w-[200px]"
          >
            {t('hero.explore')} {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
          </motion.a>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact" 
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 min-w-[200px]"
          >
            <PlayCircle className="w-5 h-5" />
            {t('hero.contact_us')}
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;

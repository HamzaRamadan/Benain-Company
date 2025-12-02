import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Bed, Bath, Square, ArrowRight, ArrowLeft, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ProjectDetailsModal from './ProjectDetailsModal';

const Projects = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [showAll, setShowAll] = useState(false);
  
  const initialProjects = [
    { id: 1, title: isRTL ? "أبراج النخيل" : "Palm Towers", location: isRTL ? "القاهرة الجديدة" : "New Cairo", price: "3,500,000", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 3, baths: 2, area: "180", tag: t('projects.status.under_construction') },
    { id: 2, title: isRTL ? "كمبوند فيردا" : "Verda Compound", location: isRTL ? "الشيخ زايد" : "Sheikh Zayed", price: "5,200,000", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 4, baths: 3, area: "250", tag: t('projects.status.ready') },
    { id: 3, title: isRTL ? "منتجع بلو" : "Blue Resort", location: isRTL ? "الساحل" : "North Coast", price: "2,800,000", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 2, baths: 1, area: "110", tag: t('projects.status.phase_one') }
  ];

  const moreProjects = [
    { id: 4, title: isRTL ? "سكاي فيو" : "Sky View", location: isRTL ? "العاصمة الإدارية" : "New Capital", price: "4,100,000", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 3, baths: 2, area: "195", tag: t('projects.status.under_construction') },
    { id: 5, title: isRTL ? "جاردن سيتي" : "Garden City", location: isRTL ? "الشروق" : "El Shorouk", price: "2,900,000", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 2, baths: 1, area: "130", tag: t('projects.status.ready') },
    { id: 6, title: isRTL ? "رويال ريزيدنس" : "Royal Residence", location: isRTL ? "التجمع الخامس" : "Fifth Settlement", price: "6,500,000", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", beds: 4, baths: 4, area: "300", tag: t('projects.status.phase_one') }
  ];

  const displayProjects = showAll ? [...initialProjects, ...moreProjects] : initialProjects;

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            {t('projects.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">{t('projects.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {displayProjects.map((project, index) => (
              <motion.div 
                layout
                key={project.id} 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-100"
              >
                <div className="relative h-72 overflow-hidden cursor-pointer" onClick={() => setSelectedProject(project)}>
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                    {project.tag}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}
                      className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg"
                    >
                      {t('projects.details')}
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                    <span className="text-primary-600 font-bold text-lg bg-primary-50 px-3 py-1 rounded-lg">{project.price} {t('projects.currency')}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-500 mb-6">
                    <MapPin className="w-4 h-4 mx-1" /> 
                    <span className="text-sm">{project.location}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                        <Bed className="w-4 h-4" />
                        <span className="text-xs">{t('projects.beds')}</span>
                      </div>
                      <span className="font-bold text-gray-900">{project.beds}</span>
                    </div>
                    <div className="text-center border-x border-gray-100">
                      <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                        <Bath className="w-4 h-4" />
                        <span className="text-xs">{t('projects.baths')}</span>
                      </div>
                      <span className="font-bold text-gray-900">{project.baths}</span>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                        <Square className="w-4 h-4" />
                        <span className="text-xs">Area</span>
                      </div>
                      <span className="font-bold text-gray-900">{project.area} m²</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="text-center mt-16">
          <motion.button 
            onClick={() => setShowAll(!showAll)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 border-2 border-primary-600 text-primary-600 px-10 py-3 rounded-full font-bold hover:bg-primary-600 hover:text-white transition-all duration-300"
          >
            {showAll ? t('projects.view_less') : t('projects.view_all')}
            {showAll ? null : (isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />)}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

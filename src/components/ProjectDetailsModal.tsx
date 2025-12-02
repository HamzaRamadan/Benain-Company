import React from 'react';
import { motion } from 'framer-motion';
import { X, MapPin, Bed, Bath, Square, CheckCircle, Phone, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Project {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  beds: number;
  baths: number;
  area: string;
  tag: string;
}

interface ProjectDetailsModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl relative z-10 flex flex-col md:flex-row overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/80 backdrop-blur p-2 rounded-full hover:bg-white hover:text-red-500 transition-colors shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4 bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
            {project.tag}
          </div>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 p-8 flex flex-col">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h2>
            <div className="flex items-center text-gray-500 mb-4">
              <MapPin className="w-5 h-5 mx-1 text-primary-600" />
              <span>{project.location}</span>
            </div>
            <div className="text-2xl font-bold text-primary-600 bg-primary-50 inline-block px-4 py-2 rounded-xl">
              {project.price} {t('projects.currency')}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8 bg-gray-50 p-4 rounded-2xl">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                <Bed className="w-5 h-5" />
              </div>
              <span className="font-bold text-gray-900 block">{project.beds} {t('projects.beds')}</span>
            </div>
            <div className="text-center border-x border-gray-200">
              <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                <Bath className="w-5 h-5" />
              </div>
              <span className="font-bold text-gray-900 block">{project.baths} {t('projects.baths')}</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                <Square className="w-5 h-5" />
              </div>
              <span className="font-bold text-gray-900 block">{project.area} m²</span>
            </div>
          </div>

          <div className="space-y-4 mb-8 flex-grow">
            <h4 className="font-bold text-lg border-b pb-2">{t('projects.modal.features')}</h4>
            <ul className="space-y-2">
              {[1, 2, 3].map((_, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{t(`projects.modal.feature_${i + 1}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3 mt-auto">
            <a href="#contact" onClick={onClose} className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors text-center shadow-lg flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              {t('nav.book')}
            </a>
            <a href="tel:19000" className="flex-none bg-gray-100 text-gray-900 p-3 rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetailsModal;

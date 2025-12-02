import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{t('contact.title')}</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-md leading-relaxed">{t('contact.subtitle')}</p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-primary-600/20 p-4 rounded-2xl group-hover:bg-primary-600 transition-colors duration-300">
                  <Phone className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('contact.info_phone')}</p>
                  <p className="font-bold text-xl">19000</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="bg-primary-600/20 p-4 rounded-2xl group-hover:bg-primary-600 transition-colors duration-300">
                  <Mail className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('contact.info_email')}</p>
                  <p className="font-bold text-xl">info@future.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-primary-600/20 p-4 rounded-2xl group-hover:bg-primary-600 transition-colors duration-300">
                  <MapPin className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">{t('contact.info_address')}</p>
                  <p className="font-bold text-xl">{t('contact.address_val')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 md:p-10 text-gray-900 shadow-2xl"
          >
            <h3 className="text-3xl font-bold mb-8">{t('contact.form_title')}</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">{t('contact.labels.name')}</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-gray-50 focus:bg-white" placeholder={t('contact.placeholders.name')} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">{t('contact.labels.phone')}</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-gray-50 focus:bg-white" placeholder={t('contact.placeholders.phone')} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">{t('contact.labels.email')}</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-gray-50 focus:bg-white" placeholder={t('contact.placeholders.email')} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">{t('contact.labels.message')}</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder={t('contact.placeholders.message')} />
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-primary-600 text-white font-bold py-4 rounded-xl hover:bg-primary-700 flex items-center justify-center gap-2 shadow-lg shadow-primary-600/30 transition-all"
              >
                {t('contact.labels.send')} <Send className="w-5 h-5 rtl:rotate-180" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

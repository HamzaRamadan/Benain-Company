import React from 'react';
import { Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t, i18n } = useTranslation();
  return (
    <footer className="bg-gray-950 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Building2 className="h-8 w-8 text-primary-500" />
          <span className="font-bold text-2xl text-white">{i18n.language === 'ar' ? 'المستقبل' : 'Future'}</span>
        </div>
        <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;

import React, { createContext, useContext, useState } from 'react';

const LeadModalContext = createContext();

export const LeadModalProvider = ({ children }) => {
  const [isInspectionOpen, setIsInspectionOpen] = useState(false);
  const [isExitIntentOpen, setIsExitIntentOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState(null);
  const [activeProductModal, setActiveProductModal] = useState(null);
  const [activeBlogModal, setActiveBlogModal] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [prefilledService, setPrefilledService] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => setToastMessage(null), 5000);
  };

  const openInspectionWithService = (serviceName = '') => {
    setPrefilledService(serviceName);
    setIsInspectionOpen(true);
  };

  return (
    <LeadModalContext.Provider
      value={{
        isInspectionOpen,
        setIsInspectionOpen,
        isExitIntentOpen,
        setIsExitIntentOpen,
        activeServiceModal,
        setActiveServiceModal,
        activeProductModal,
        setActiveProductModal,
        activeBlogModal,
        setActiveBlogModal,
        lightboxImage,
        setLightboxImage,
        prefilledService,
        openInspectionWithService,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </LeadModalContext.Provider>
  );
};

export const useLeadModal = () => useContext(LeadModalContext);

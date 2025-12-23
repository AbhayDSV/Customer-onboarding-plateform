import React, { createContext, useContext, useState, useEffect } from 'react';

const OnboardingContext = createContext(null);

export const useOnboarding = () => {
    const context = useContext(OnboardingContext);
    if (!context) {
        throw new Error('useOnboarding must be used within an OnboardingProvider');
    }
    return context;
};

const STORAGE_KEY = 'onboardingData';

const initialState = {
    currentStep: 1,
    companyProfile: {},
    hiringRequirement: {},
    proposal: null,
    agreement: null,
    complianceDocuments: [],
    processDocument: null,
    clientId: null,
    status: 'in_progress' // in_progress, completed
};

export const OnboardingProvider = ({ children }) => {
    const [data, setData] = useState(initialState);

    useEffect(() => {
        // Load saved data from localStorage
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setData(JSON.parse(saved));
            } catch (error) {
                console.error('Error loading onboarding data:', error);
            }
        }
    }, []);

    const saveData = (updates) => {
        setData(prev => {
            const newData = { ...prev, ...updates };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
            return newData;
        });
    };

    const updateCompanyProfile = (profileData) => {
        saveData({ companyProfile: { ...data.companyProfile, ...profileData } });
    };

    const updateHiringRequirement = (requirementData) => {
        saveData({ hiringRequirement: { ...data.hiringRequirement, ...requirementData } });
    };

    const setCurrentStep = (step) => {
        saveData({ currentStep: step });
    };

    const nextStep = () => {
        saveData({ currentStep: data.currentStep + 1 });
    };

    const previousStep = () => {
        if (data.currentStep > 1) {
            saveData({ currentStep: data.currentStep - 1 });
        }
    };

    const completeOnboarding = (clientId) => {
        saveData({
            status: 'completed',
            clientId,
            completedAt: new Date().toISOString()
        });
    };

    const resetOnboarding = () => {
        localStorage.removeItem(STORAGE_KEY);
        setData(initialState);
    };

    // Note: goToStep is not defined in the original code.
    // If it's intended to be a function, it needs to be defined first.
    // For now, it's included as requested, but will cause a reference error if used.
    const goToStep = (step) => {
        saveData({ currentStep: step });
    };

    return (
        <OnboardingContext.Provider value={{
            currentStep: data.currentStep,
            companyProfile: data.companyProfile,
            hiringRequirement: data.hiringRequirement,
            proposal: data.proposal,
            agreement: data.agreement,
            complianceDocuments: data.complianceDocuments,
            processDocument: data.processDocument,
            clientId: data.clientId,
            status: data.status, // Added status from data
            saveData,
            updateCompanyProfile,
            updateHiringRequirement,
            setCurrentStep, // Kept setCurrentStep as it was in original value
            nextStep,
            previousStep,
            goToStep, // Included goToStep as per instruction
            completeOnboarding,
            resetOnboarding // Kept resetOnboarding as it was in original value
        }}>
            {children}
        </OnboardingContext.Provider>
    );
};

import React from 'react';
import { Check } from 'lucide-react';
import './ProgressTracker.css';

const steps = [
    { id: 1, label: 'Registration', path: '/register' },
    { id: 2, label: 'Company Details', path: '/company-profile' },
    { id: 3, label: 'Hiring Requirement', path: '/hiring-requirement' },
    { id: 4, label: 'Proposal', path: '/proposal' },
    { id: 5, label: 'Agreement', path: '/agreement' },
    { id: 6, label: 'Compliance', path: '/compliance' },
    { id: 7, label: 'Process Document', path: '/process-document' },
    { id: 8, label: 'Activation', path: '/activation' }
];

const ProgressTracker = ({ currentStep = 1 }) => {
    return (
        <div className="progress-tracker">
            <div className="progress-tracker-container">
                {steps.map((step, index) => {
                    const isCompleted = step.id < currentStep;
                    const isCurrent = step.id === currentStep;
                    const isUpcoming = step.id > currentStep;

                    return (
                        <div key={step.id} className="progress-step-wrapper">
                            <div className="progress-step">
                                <div
                                    className={`
                    progress-step-circle
                    ${isCompleted ? 'completed' : ''}
                    ${isCurrent ? 'current' : ''}
                    ${isUpcoming ? 'upcoming' : ''}
                  `}
                                >
                                    {isCompleted ? (
                                        <Check size={16} />
                                    ) : (
                                        <span>{step.id}</span>
                                    )}
                                </div>
                                <div className="progress-step-label">
                                    {step.label}
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`
                    progress-connector
                    ${isCompleted ? 'completed' : ''}
                  `}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressTracker;

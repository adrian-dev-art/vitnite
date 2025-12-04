import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Loader } from 'lucide-react';
import SportTypeSelector from '../components/onboarding/SportTypeSelector';
import QuestionnaireForm from '../components/onboarding/QuestionnaireForm';
import { useFitness } from '../context/FitnessContext';
import Button from '../components/common/Button';

const Onboarding = () => {
    const navigate = useNavigate();
    const { saveFitnessProfile, generatePlans } = useFitness();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        sportType: '',
        age: '',
        gender: '',
        height: '',
        weight: '',
        goals: '',
        experience: '',
        availableTime: '',
        daysPerWeek: '',
        equipment: [],
        dietaryPreferences: '',
        allergies: [],
        injuries: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const totalSteps = 3;

    const handleSportTypeSelect = (type) => {
        setFormData({ ...formData, sportType: type });
    };

    const handleFormChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleNext = () => {
        if (step === 1 && !formData.sportType) {
            setError('Please select a sport type');
            return;
        }
        setError('');
        setStep(step + 1);
    };

    const handleBack = () => {
        setError('');
        setStep(step - 1);
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError('');

        // Save fitness profile
        const profileResult = await saveFitnessProfile(formData);

        if (!profileResult.success) {
            setError(profileResult.message);
            setLoading(false);
            return;
        }

        // Generate AI plans
        const plansResult = await generatePlans();

        if (plansResult.success) {
            navigate('/dashboard');
        } else {
            setError(plansResult.message);
        }

        setLoading(false);
    };

    const progress = (step / totalSteps) * 100;

    return (
        <div style={{ minHeight: '100vh', padding: '2rem' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '3rem', textAlign: 'center' }}
                >
                    <h1>Let's Personalize Your Experience</h1>
                    <p>Tell us about yourself so we can create the perfect fitness plan</p>

                    {/* Progress Bar */}
                    <div style={{ marginTop: '2rem' }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem',
                            fontSize: '0.875rem',
                            color: 'var(--text-secondary)'
                        }}>
                            <span>Step {step} of {totalSteps}</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="progress-bar">
                            <motion.div
                                className="progress-bar-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Error Message */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            padding: '1rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid var(--accent-danger)',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--accent-danger)',
                            marginBottom: '2rem',
                            textAlign: 'center'
                        }}
                    >
                        {error}
                    </motion.div>
                )}

                {/* Step Content */}
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <SportTypeSelector
                            key="step1"
                            selected={formData.sportType}
                            onSelect={handleSportTypeSelect}
                        />
                    )}

                    {step === 2 && (
                        <QuestionnaireForm
                            key="step2"
                            formData={formData}
                            onChange={handleFormChange}
                            step={1}
                        />
                    )}

                    {step === 3 && (
                        <QuestionnaireForm
                            key="step3"
                            formData={formData}
                            onChange={handleFormChange}
                            step={2}
                        />
                    )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '3rem',
                        gap: '1rem'
                    }}
                >
                    {step > 1 && (
                        <Button
                            variant="secondary"
                            onClick={handleBack}
                            disabled={loading}
                        >
                            <ArrowLeft size={20} />
                            Back
                        </Button>
                    )}

                    <div style={{ marginLeft: 'auto' }}>
                        {step < totalSteps ? (
                            <Button
                                variant="primary"
                                onClick={handleNext}
                            >
                                Next
                                <ArrowRight size={20} />
                            </Button>
                        ) : (
                            <Button
                                variant="success"
                                onClick={handleSubmit}
                                loading={loading}
                            >
                                {loading ? <Loader className="spinner" size={20} /> : null}
                                Generate My Plan
                            </Button>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Onboarding;

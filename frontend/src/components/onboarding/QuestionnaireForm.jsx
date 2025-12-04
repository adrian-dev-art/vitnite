import { motion } from 'framer-motion';
import Card from '../common/Card';

const QuestionnaireForm = ({ formData, onChange, step }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange(name, value);
    };

    const handleArrayChange = (name, value) => {
        const values = value.split(',').map(v => v.trim()).filter(v => v);
        onChange(name, values);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
        >
            <Card>
                {step === 1 && (
                    <>
                        <h2 style={{ marginBottom: '2rem' }}>Personal Information</h2>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Age
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="25"
                                    required
                                    min="13"
                                    max="100"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Gender
                                </label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                    style={{ cursor: 'pointer' }}
                                >
                                    <option value="">Select</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Height (cm)
                                </label>
                                <input
                                    type="number"
                                    name="height"
                                    value={formData.height}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="170"
                                    required
                                    min="100"
                                    max="250"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="70"
                                    required
                                    min="30"
                                    max="300"
                                />
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Fitness Goals
                            </label>
                            <textarea
                                name="goals"
                                value={formData.goals}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., Build muscle, lose weight, increase endurance..."
                                required
                                rows="3"
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Experience Level
                            </label>
                            <select
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                className="input-field"
                                required
                                style={{ cursor: 'pointer' }}
                            >
                                <option value="">Select</option>
                                <option value="beginner">Beginner - Just starting out</option>
                                <option value="intermediate">Intermediate - Training for 6+ months</option>
                                <option value="advanced">Advanced - Training for years</option>
                            </select>
                        </div>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h2 style={{ marginBottom: '2rem' }}>Training & Nutrition Preferences</h2>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Available Time per Session
                                </label>
                                <select
                                    name="availableTime"
                                    value={formData.availableTime}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                    style={{ cursor: 'pointer' }}
                                >
                                    <option value="">Select</option>
                                    <option value="15-30 minutes">15-30 minutes</option>
                                    <option value="30-45 minutes">30-45 minutes</option>
                                    <option value="45-60 minutes">45-60 minutes</option>
                                    <option value="60+ minutes">60+ minutes</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                    Training Days per Week
                                </label>
                                <select
                                    name="daysPerWeek"
                                    value={formData.daysPerWeek}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                    style={{ cursor: 'pointer' }}
                                >
                                    <option value="">Select</option>
                                    <option value="2">2 days</option>
                                    <option value="3">3 days</option>
                                    <option value="4">4 days</option>
                                    <option value="5">5 days</option>
                                    <option value="6">6 days</option>
                                    <option value="7">7 days</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Available Equipment
                            </label>
                            <input
                                type="text"
                                name="equipment"
                                value={formData.equipment.join(', ')}
                                onChange={(e) => handleArrayChange('equipment', e.target.value)}
                                className="input-field"
                                placeholder="e.g., Dumbbells, Resistance Bands, Pull-up Bar (comma-separated)"
                            />
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
                                Leave empty if no equipment
                            </p>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Dietary Preferences
                            </label>
                            <input
                                type="text"
                                name="dietaryPreferences"
                                value={formData.dietaryPreferences}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., Vegetarian, Vegan, Keto, No preference"
                            />
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Food Allergies
                            </label>
                            <input
                                type="text"
                                name="allergies"
                                value={formData.allergies.join(', ')}
                                onChange={(e) => handleArrayChange('allergies', e.target.value)}
                                className="input-field"
                                placeholder="e.g., Nuts, Dairy, Gluten (comma-separated)"
                            />
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
                                Injuries or Limitations (Optional)
                            </label>
                            <textarea
                                name="injuries"
                                value={formData.injuries}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="Any injuries or physical limitations we should be aware of?"
                                rows="3"
                                style={{ resize: 'vertical' }}
                            />
                        </div>
                    </>
                )}
            </Card>
        </motion.div>
    );
};

export default QuestionnaireForm;

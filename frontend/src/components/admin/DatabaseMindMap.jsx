import { useState, useEffect } from 'react';
import { X, Database, User, Dumbbell, Utensils, Target, Heart, Activity } from 'lucide-react';
import { getDocumentRelations } from '../../utils/adminApi';

const DatabaseMindMap = ({ document, collection, onClose }) => {
    const [relatedData, setRelatedData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Define collection relationships and icons
    const collectionConfig = {
        users: {
            icon: User,
            color: '#4285f4',
            relations: ['fitnessprofile', 'workoutplan', 'mealplan']
        },
        fitnessprofiles: {
            icon: Heart,
            color: '#ea4335',
            relations: ['user', 'workoutplans', 'mealplans']
        },
        workoutplans: {
            icon: Dumbbell,
            color: '#fbbc04',
            relations: ['user', 'fitnessprofile']
        },
        mealplans: {
            icon: Utensils,
            color: '#34a853',
            relations: ['user', 'fitnessprofile']
        },
        goals: {
            icon: Target,
            color: '#9c27b0',
            relations: ['user', 'fitnessprofile']
        }
    };

    useEffect(() => {
        fetchRelations();
    }, [document, collection]);

    const fetchRelations = async () => {
        try {
            setLoading(true);
            const relations = await getDocumentRelations(collection, document._id);
            setRelatedData(relations);
            setError(null);
        } catch (err) {
            console.error('Error fetching relations:', err);
            setError(err.response?.data?.message || 'Failed to fetch relations');
        } finally {
            setLoading(false);
        }
    };

    const formatRelationDisplay = (key, value) => {
        if (key === 'user') {
            return `${value.name} (${value.email})`;
        } else if (key === 'fitnessProfile') {
            return `${value.fitnessGoal || 'N/A'} - ${value.activityLevel || 'N/A'}`;
        } else if (key === 'workoutPlan') {
            return `${value.name} (${value.difficulty})`;
        } else if (key === 'mealPlan') {
            return `${value.name} (${value.calorieTarget} cal)`;
        } else if (key === 'allWorkoutPlans') {
            return `${value.length} workout plan(s)`;
        } else if (key === 'allMealPlans') {
            return `${value.length} meal plan(s)`;
        } else if (key === 'workoutPlans') {
            return `${value.length} workout plan(s)`;
        } else if (key === 'mealPlans') {
            return `${value.length} meal plan(s)`;
        }

        if (typeof value === 'object' && value !== null) {
            return value.name || value.email || value._id?.substring(0, 8) + '...' || 'Related item';
        }
        return String(value).substring(0, 50);
    };

    const formatValue = (value) => {
        if (typeof value === 'object' && value !== null) {
            if (value._id) return value._id.substring(0, 8) + '...';
            return JSON.stringify(value).substring(0, 50) + '...';
        }
        if (typeof value === 'string' && value.length > 50) {
            return value.substring(0, 50) + '...';
        }
        return String(value);
    };

    const config = collectionConfig[collection.toLowerCase()] || {
        icon: Database,
        color: '#607d8b',
        relations: []
    };

    const Icon = config.icon;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="mind-map-container glass-card" onClick={e => e.stopPropagation()}>
                <div className="mind-map-header">
                    <h2>
                        <Database size={24} />
                        Document Relationships
                    </h2>
                    <button onClick={onClose} className="btn-close">
                        <X size={20} />
                    </button>
                </div>

                {loading ? (
                    <div className="loading-spinner"></div>
                ) : error ? (
                    <div className="mind-map-content">
                        <div className="error-message glass-card">
                            <p>{error}</p>
                        </div>
                    </div>
                ) : (
                    <div className="mind-map-content">
                        {/* Central Node */}
                        <div className="mind-map-canvas">
                            <div className="central-node" style={{ borderColor: config.color }}>
                                <div className="node-icon" style={{ backgroundColor: config.color }}>
                                    <Icon size={32} />
                                </div>
                                <div className="node-content">
                                    <h3>{collection}</h3>
                                    <p className="node-id">ID: {document._id?.substring(0, 12)}...</p>
                                </div>
                            </div>

                            {/* Related Nodes */}
                            <div className="related-nodes">
                                {Object.entries(relatedData).map(([key, value], index) => {
                                    const relatedCollection = key.replace(/([A-Z])/g, '$1').toLowerCase();
                                    const relatedConfig = collectionConfig[relatedCollection] || collectionConfig[key.toLowerCase()] || {
                                        icon: Database,
                                        color: '#999'
                                    };
                                    const RelatedIcon = relatedConfig.icon;

                                    return (
                                        <div
                                            key={key}
                                            className={`related-node position-${index}`}
                                            style={{ borderColor: relatedConfig.color }}
                                        >
                                            <svg className="connection-line" style={{ stroke: relatedConfig.color }}>
                                                <line x1="50%" y1="0" x2="50%" y2="100%" />
                                            </svg>
                                            <div className="node-icon-small" style={{ backgroundColor: relatedConfig.color }}>
                                                <RelatedIcon size={20} />
                                            </div>
                                            <div className="node-content-small">
                                                <h4>{key}</h4>
                                                <p>{formatRelationDisplay(key, value)}</p>
                                            </div>
                                        </div>
                                    );
                                })}

                                {Object.keys(relatedData).length === 0 && (
                                    <div className="no-relations">
                                        <Database size={32} />
                                        <p>No related documents found</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Document Details */}
                        <div className="document-details">
                            <h3>Document Details</h3>
                            <div className="details-grid">
                                {Object.entries(document).map(([key, value]) => {
                                    if (key === '__v' || key === '_id') return null;
                                    return (
                                        <div key={key} className="detail-item">
                                            <span className="detail-key">{key}:</span>
                                            <span className="detail-value">{formatValue(value)}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DatabaseMindMap;

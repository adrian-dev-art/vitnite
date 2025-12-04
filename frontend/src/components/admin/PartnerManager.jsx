import { useState, useEffect } from 'react';
import { Map, Plus, Trash2, MapPin, RefreshCw } from 'lucide-react';
import api from '../../utils/api';
import GISMap from './GISMap';
import '../../styles/leaflet-custom.css';

const PartnerManager = () => {
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newPartner, setNewPartner] = useState({
        name: '',
        type: 'gym',
        address: '',
        lat: '',
        long: '',
        reward: ''
    });

    useEffect(() => {
        fetchPartners();
    }, []);

    const fetchPartners = async () => {
        setLoading(true);
        try {
            const response = await api.get('/partners');
            setPartners(response.data);
        } catch (error) {
            console.error('Error fetching partners:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddPartner = async (e) => {
        e.preventDefault();
        try {
            await api.post('/partners', {
                ...newPartner,
                coordinates: [parseFloat(newPartner.long), parseFloat(newPartner.lat)]
            });
            setShowAddForm(false);
            fetchPartners();
            setNewPartner({ name: '', type: 'gym', address: '', lat: '', long: '', reward: '' });
        } catch (error) {
            console.error('Error adding partner:', error);
        }
    };

    const handleDeletePartner = async (id) => {
        if (window.confirm('Are you sure you want to delete this partner?')) {
            try {
                await api.delete(`/partners/${id}`);
                fetchPartners();
            } catch (error) {
                console.error('Error deleting partner:', error);
                alert('Failed to delete partner');
            }
        }
    };

    const handleMapClick = (latlng) => {
        setNewPartner({
            ...newPartner,
            lat: latlng.lat.toFixed(6),
            long: latlng.lng.toFixed(6)
        });
        if (!showAddForm) {
            setShowAddForm(true);
        }
    };

    return (
        <div className="partner-manager">
            <div className="section-header">
                <h2><MapPin className="icon" /> Partner & GIS Management</h2>
                <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                    <Plus size={18} /> Add Partner
                </button>
            </div>

            {/* Interactive GIS Map */}
            <div className="gis-map-container glass-card">
                <div className="map-header">
                    <div className="header-left">
                        <h3><Map size={18} /> Live GIS Map</h3>
                        <span className="live-badge">● Live Tracking</span>
                        <span className="map-hint">💡 Click on map to add new partner</span>
                    </div>
                    <button className="btn-icon" onClick={fetchPartners} title="Refresh Map">
                        <RefreshCw size={16} className={loading ? 'spin' : ''} />
                    </button>
                </div>
                <GISMap
                    partners={partners}
                    onMapClick={handleMapClick}
                    center={[-6.9175, 107.6191]}
                    zoom={13}
                />
            </div>

            {showAddForm && (
                <div className="add-partner-form glass-card">
                    <h3>Add New Partner</h3>
                    <form onSubmit={handleAddPartner}>
                        <div className="form-grid">
                            <input
                                type="text"
                                placeholder="Partner Name"
                                value={newPartner.name}
                                onChange={e => setNewPartner({ ...newPartner, name: e.target.value })}
                                required
                            />
                            <select
                                value={newPartner.type}
                                onChange={e => setNewPartner({ ...newPartner, type: e.target.value })}
                            >
                                <option value="gym">Gym</option>
                                <option value="food">Food</option>
                                <option value="coffee">Coffee</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Address"
                                value={newPartner.address}
                                onChange={e => setNewPartner({ ...newPartner, address: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Reward (e.g. 20% OFF)"
                                value={newPartner.reward}
                                onChange={e => setNewPartner({ ...newPartner, reward: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Latitude"
                                value={newPartner.lat}
                                onChange={e => setNewPartner({ ...newPartner, lat: e.target.value })}
                                required
                                step="any"
                            />
                            <input
                                type="number"
                                placeholder="Longitude"
                                value={newPartner.long}
                                onChange={e => setNewPartner({ ...newPartner, long: e.target.value })}
                                required
                                step="any"
                            />
                        </div>
                        <button type="submit" className="btn-submit">Save Partner</button>
                    </form>
                </div>
            )}

            <div className="partners-list">
                <h3>Active Partners</h3>
                <div className="table-container glass-card">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Location</th>
                                <th>Reward</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {partners.map(partner => (
                                <tr key={partner._id}>
                                    <td>{partner.name}</td>
                                    <td>
                                        <span className={`badge badge-${partner.type}`}>{partner.type}</span>
                                    </td>
                                    <td>{partner.location.coordinates.join(', ')}</td>
                                    <td>{partner.reward}</td>
                                    <td>
                                        <button className="btn-icon delete" onClick={() => handleDeletePartner(partner._id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PartnerManager;

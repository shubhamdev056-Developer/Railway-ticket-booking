import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Home = () => {
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!source || !destination || !date) {
            toast.warning('Please fill in all search fields');
            return;
        }

        // Navigate to results page with search params
        navigate(`/search?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}&date=${encodeURIComponent(date)}`);
    };

    return (
        <div>
            {/* Hero Section */}
            <div style={{
                textAlign: 'center',
                padding: '4rem 1rem 6rem',
                animation: 'fadeIn 0.8s ease-out'
            }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    marginBottom: '1rem',
                    background: 'linear-gradient(to right, var(--primary), var(--accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Next Generation Train Travel
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
                    Experience seamless booking, real-time availability, and secure systems for your next journey.
                </p>
            </div>

            {/* Search Console */}
            <div className="glass-panel" style={{
                maxWidth: '900px',
                margin: '-3rem auto 4rem',
                padding: '2rem',
                position: 'relative',
                zIndex: 10
            }}>
                <form onSubmit={handleSearch} style={{
                    display: 'flex',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    alignItems: 'flex-end'
                }}>
                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <label className="form-label">
                            <FaMapMarkerAlt style={{ marginRight: '0.5rem', color: 'var(--primary)' }} />
                            From Station
                        </label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Mumbai"
                            value={source}
                            onChange={(e) => setSource(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <label className="form-label">
                            <FaMapMarkerAlt style={{ marginRight: '0.5rem', color: 'var(--accent)' }} />
                            To Station
                        </label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g. Delhi"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <label className="form-label">
                            <FaCalendarAlt style={{ marginRight: '0.5rem', color: 'var(--primary)' }} />
                            Date of Journey
                        </label>
                        <input
                            type="date"
                            className="form-input"
                            value={date}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ padding: '0.875rem 2rem', height: '100%' }}>
                        <FaSearch /> Search
                    </button>
                </form>
            </div>

            {/* Features Section */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
                {[
                    { title: 'Fast Booking', desc: 'Secure your seats in under 2 minutes with our streamlined flow.' },
                    { title: 'Live Availability', desc: 'Real-time sync with train inventories ensures accurate seating.' },
                    { title: 'Secure Platform', desc: 'Enterprise-grade JWT authentication and secure data transmission.' }
                ].map((feature, i) => (
                    <div key={i} className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{feature.title}</h3>
                        <p style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;

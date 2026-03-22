import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { trainService } from '../services/api';
import { toast } from 'react-toastify';
import { FaTrain, FaClock, FaCalendarAlt } from 'react-icons/fa';

const TrainResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(true);

    const source = searchParams.get('source');
    const destination = searchParams.get('destination');
    const date = searchParams.get('date');

    useEffect(() => {
        if (source && destination && date) {
            searchTrains();
        } else {
            setLoading(false);
        }
    }, [source, destination, date]);

    const searchTrains = async () => {
        try {
            const response = await trainService.search(source, destination, date);
            setTrains(response.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to search trains');
            setLoading(false);
        }
    };

    if (!source || !destination || !date) {
        return (
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <h2>Invalid Search Parameters</h2>
                <button className="btn btn-outline" onClick={() => navigate('/')} style={{ marginTop: '1rem' }}>
                    Go Back Home
                </button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                        {source} → {destination}
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                        <FaCalendarAlt />
                        <span>{date}</span>
                    </div>
                </div>
                <button className="btn btn-outline" onClick={() => navigate('/')}>
                    Modify Search
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                    <div className="spinner" style={{ margin: '0 auto 1rem' }}></div>
                    Loading available trains...
                </div>
            ) : trains.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                    <FaTrain size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
                    <h3>No trains found</h3>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                        We couldn't find any trains running on this route for the selected date.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {trains.map((result, index) => {
                        const { train, schedule, availableSeats } = result;
                        return (
                            <div key={index} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                        <h3 style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>{train.name}</h3>
                                        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                                            #{train.trainNumber}
                                        </span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginTop: '1rem' }}>
                                        <div>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{schedule.departureTime}</div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{train.source}</div>
                                        </div>
                                        <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                            <span style={{ fontSize: '0.75rem' }}>--- <FaTrain /> ---</span>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{schedule.arrivalTime}</div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{train.destination}</div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginLeft: '2rem', paddingLeft: '2rem', borderLeft: '1px solid var(--glass-border)' }}>
                                    <div style={{
                                        fontSize: '0.875rem',
                                        marginBottom: '1rem',
                                        color: availableSeats > 0 ? 'var(--success)' : 'var(--danger)',
                                        fontWeight: '600'
                                    }}>
                                        {availableSeats > 0 ? `${availableSeats} Seats Available` : 'Waitlist / Full'}
                                    </div>

                                    <button
                                        className="btn btn-primary"
                                        disabled={availableSeats === 0}
                                        onClick={() => navigate(`/book/${train.id}/${schedule.id}`)}
                                    >
                                        Select Seats
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default TrainResults;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { trainService, bookingService } from '../services/api';
import { toast } from 'react-toastify';
import { FaChair } from 'react-icons/fa';
import './SeatSelection.css'; // We'll create a CSS module for the grid

const SeatSelection = () => {
    const { trainId, scheduleId } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        fetchAvailability();
    }, [trainId, scheduleId]);

    const fetchAvailability = async () => {
        try {
            const response = await trainService.getAvailability(trainId, scheduleId);
            setData(response.data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch seat availability');
            setLoading(false);
        }
    };

    const toggleSeat = (seatId, status) => {
        if (status !== 'AVAILABLE') return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            if (selectedSeats.length >= 6) {
                toast.warning('You can only select up to 6 seats per booking');
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleBooking = async () => {
        if (selectedSeats.length === 0) {
            toast.warning('Please select at least one seat');
            return;
        }

        setBookingLoading(true);
        try {
            const request = {
                trainId,
                scheduleId,
                seatIds: selectedSeats
            };

            await bookingService.create(request);
            toast.success('Tickets booked successfully!');
            navigate('/bookings');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                <div className="spinner"></div> {/* Apply global CSS spinner class if exists or normal CSS */}
                <p style={{ marginLeft: '1rem' }}>Loading seat map...</p>
            </div>
        );
    }

    if (!data) return <div>No data available</div>;

    const { train, schedule, allSeats, availableCount } = data;

    // Group seats by coach
    const coaches = {};
    allSeats.forEach(seat => {
        if (!coaches[seat.coach]) {
            coaches[seat.coach] = [];
        }
        coaches[seat.coach].push(seat);
    });

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h2>{train.name} ({train.trainNumber})</h2>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', color: 'var(--text-muted)' }}>
                    <div><strong>Route:</strong> {train.source} → {train.destination}</div>
                    <div><strong>Date:</strong> {schedule.date}</div>
                    <div><strong>Timing:</strong> {schedule.departureTime} → {schedule.arrivalTime}</div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <span style={{
                        background: 'rgba(16, 185, 129, 0.2)',
                        color: 'var(--success)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600'
                    }}>
                        {availableCount} Seats Available
                    </span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {/* Seat Legend */}
                <div className="glass-panel" style={{ padding: '1.5rem', flex: '1', minWidth: '250px', alignSelf: 'flex-start' }}>
                    <h3>Legend</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="seat-icon available"><FaChair /></div> Available
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="seat-icon selected"><FaChair /></div> Selected
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="seat-icon booked"><FaChair /></div> Booked
                        </div>
                    </div>

                    <div style={{ marginTop: '2rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                        <h3>Selection Summary</h3>
                        <p style={{ margin: '1rem 0', fontSize: '1.25rem' }}>
                            Selected: <strong>{selectedSeats.length}</strong>
                        </p>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={handleBooking}
                            disabled={selectedSeats.length === 0 || bookingLoading}
                        >
                            {bookingLoading ? 'Processing...' : 'Book Tickets'}
                        </button>
                    </div>
                </div>

                {/* Seat Grid */}
                <div className="glass-panel" style={{ padding: '2rem', flex: '2', minWidth: '400px' }}>
                    {Object.entries(coaches).map(([coachName, seats]) => (
                        <div key={coachName} style={{ marginBottom: '3rem' }}>
                            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                                Coach {coachName}
                            </h3>

                            <div className="seat-grid">
                                {seats.map(seat => {
                                    const isSelected = selectedSeats.includes(seat.id);
                                    let statusClass = 'available';

                                    if (seat.status === 'BOOKED') statusClass = 'booked';
                                    else if (isSelected) statusClass = 'selected';

                                    return (
                                        <button
                                            key={seat.id}
                                            className={`seat-btn ${statusClass}`}
                                            onClick={() => toggleSeat(seat.id, seat.status)}
                                            disabled={seat.status === 'BOOKED'}
                                            title={`Seat ${seat.seatNumber}`}
                                        >
                                            <FaChair size={24} />
                                            <span className="seat-number">{seat.seatNumber}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SeatSelection;

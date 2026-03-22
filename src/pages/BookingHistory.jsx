import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/api';
import { toast } from 'react-toastify';

const BookingHistory = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const { data } = await bookingService.getUserBookings();
            setBookings(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch bookings');
            setLoading(false);
        }
    };

    const handleCancel = async (bookingId) => {
        try {
            await bookingService.cancel(bookingId);
            toast.success('Booking cancelled successfully');
            // Update local state instead of refetching
            setBookings(bookings.map(b =>
                b.id === bookingId ? { ...b, bookingStatus: 'CANCELLED' } : b
            ));
        } catch (error) {
            toast.error(error.response?.data?.message || 'Cancellation failed');
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading bookings...</div>;
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                My Bookings
            </h2>

            {bookings.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <p>You haven't made any bookings yet.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {bookings.map(booking => (
                        <div key={booking.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div>
                                    <h3 style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>{booking.trainName}</h3>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        Booking ID: {booking.id}
                                    </div>
                                </div>

                                <span style={{
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: '100px',
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    backgroundColor: booking.bookingStatus === 'CONFIRMED' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                    color: booking.bookingStatus === 'CONFIRMED' ? 'var(--success)' : 'var(--danger)'
                                }}>
                                    {booking.bookingStatus}
                                </span>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Route</div>
                                    <div style={{ fontWeight: '500' }}>{booking.source} → {booking.destination}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Date & Time</div>
                                    <div style={{ fontWeight: '500' }}>{booking.date} at {booking.departureTime}</div>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Seats ({booking.seatDetails.length})</div>
                                    <div style={{ fontWeight: '500', color: 'var(--accent)' }}>
                                        {booking.seatDetails.join(', ')}
                                    </div>
                                </div>
                            </div>

                            {booking.bookingStatus === 'CONFIRMED' && (
                                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                                    <button
                                        className="btn btn-outline"
                                        style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                                        onClick={() => {
                                            if (window.confirm('Are you sure you want to cancel this booking?')) {
                                                handleCancel(booking.id);
                                            }
                                        }}
                                    >
                                        Cancel Booking
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingHistory;

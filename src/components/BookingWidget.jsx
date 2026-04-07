import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClock, FaUser, FaWhatsapp } from 'react-icons/fa';
import './BookingWidget.css';

const BookingWidget = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [userName, setUserName] = useState('');

  // Set today's date as min for the date picker
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (selectedDate) {
      const slots = generateTimeSlots(selectedDate);
      setAvailableSlots(slots);
      setSelectedTime(''); // reset time if date changes
    } else {
      setAvailableSlots([]);
    }
  }, [selectedDate]);

  const generateTimeSlots = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDay(); // 0 is Sunday, 6 is Saturday
    
    if (day === 0) return []; // Closed on Sunday

    const slots = [];
    // Mon-Fri (1-5) goes until 18:00, Sat (6) goes until 16:00
    const endHour = day === 6 ? 16 : 18;

    for (let h = 9; h < endHour; h++) {
      for (let m = 0; m < 60; m += 20) {
        let hourStr = h.toString().padStart(2, '0');
        let minStr = m.toString().padStart(2, '0');
        slots.push(`${hourStr}:${minStr}`);
      }
    }
    return slots;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !userName) {
      alert("Udfyld venligst dato, tidspunkt og dit navn.");
      return;
    }

    // Format the date to be more readable (e.g., DD/MM/YYYY)
    const dateObj = new Date(selectedDate);
    const formattedDate = dateObj.toLocaleDateString('da-DK', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

    const phoneNumber = "4542309307"; 
    const messageTemplate = `Hej i-KLIP! Jeg vil gerne bestille en tid:
*Dato:* ${formattedDate}
*Tidspunkt:* kl. ${selectedTime}
*Navn:* ${userName}`;

    const encodedMessage = encodeURIComponent(messageTemplate);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="booking-widget-container">
      <h3 className="booking-title">Book en Tid</h3>
      <p className="booking-subtitle">Vælg dato og tid for at sende en bookinganmodning via WhatsApp.</p>
      
      <form className="booking-form" onSubmit={handleBookingSubmit}>
        
        {/* Date Picker */}
        <div className="form-group">
          <label><FaCalendarAlt /> Vælg Dato</label>
          <input 
            type="date" 
            min={today}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="booking-input"
            required
          />
        </div>

        {/* Time Slots Layout */}
        {selectedDate && (
          <div className="form-group fade-in">
            <label><FaClock /> Ledige Tider ({availableSlots.length > 0 ? availableSlots.length + ' tider' : 'Lukket'})</label>
            {availableSlots.length === 0 ? (
              <div className="closed-notice">Salonen har lukket på denne dato (Søndag).</div>
            ) : (
              <div className="time-slots-grid">
                {availableSlots.map(slot => (
                  <button 
                    type="button"
                    key={slot} 
                    className={`time-slot-btn ${selectedTime === slot ? 'active' : ''}`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Name Input */}
        {selectedTime && (
          <div className="form-group fade-in">
            <label><FaUser /> Dit Navn</label>
            <input 
              type="text" 
              placeholder="F.eks. Anders Andersen" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="booking-input"
              required
            />
          </div>
        )}

        {/* Submit */}
        <button type="submit" className="btn-primary w-full booking-submit" disabled={!selectedTime || !userName || !selectedDate}>
          <FaWhatsapp size={20} /> Anmod om Booking
        </button>

      </form>
    </div>
  );
};

export default BookingWidget;

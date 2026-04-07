import React, { useState, useEffect } from 'react';
import { FaCalendarAlt, FaClock, FaUser, FaWhatsapp } from 'react-icons/fa';
import './BookingWidget.css';

const BookingWidget = () => {
  // ==========================================
  // 🧠 React State (The Component's Memory)
  // ==========================================
  // "useState" is how React remembers things securely. 
  // For example, when the user types their name, it gets saved into the "userName" memory bank.
  // The empty quotes '' mean the memory is completely blank when the website first loads.
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');
  const [userName, setUserName] = useState('');

  // We grab the exact date right now to prevent users from booking times in the past.
  // ".split('T')[0]" cuts off the hours and minutes, leaving us with just 'YYYY-MM-DD'.
  const today = new Date().toISOString().split('T')[0];

  // ==========================================
  // ⚙️ React Effect (Automated Actions)
  // ==========================================
  // "useEffect" tells React: "Whenever the user's Selected Date changes, run this block of code automatically!"
  useEffect(() => {
    if (selectedDate) {
      // If they picked a date, calculate which 20-minute time slots we need to show.
      const slots = generateTimeSlots(selectedDate);
      setAvailableSlots(slots);
      setSelectedTime(''); // Reset the selected time since they picked a completely new day.
    } else {
      setAvailableSlots([]); // If they clear the date picker, clear the times.
    }
  }, [selectedDate]);

  // ==========================================
  // 🧮 Logic Function (The Brains of the Widget)
  // ==========================================
  // This calculates mathematical 20-minute gaps based on whether it's a weekday or a weekend!
  const generateTimeSlots = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDay(); // Evaluates the day: 0 is Sunday, 6 is Saturday.
    
    // If the math returns a 0 (Sunday), return an empty array (meaning zero available times).
    if (day === 0) return []; 

    const slots = [];
    // Mon-Fri (1-5) goes until 18:00, Saturday (6) goes until 16:00.
    const endHour = day === 6 ? 16 : 18;

    // A classic loop: start "h" (hour) at 9, and count up until we hit the "endHour".
    for (let h = 9; h < endHour; h++) {
      // Nested Loop: inside each hour, start "m" (minutes) at 0, and step up by 20 every loop!
      for (let m = 0; m < 60; m += 20) {
        let hourStr = h.toString().padStart(2, '0'); // padStart forces "9" to become "09" so it looks professional.
        let minStr = m.toString().padStart(2, '0');
        slots.push(`${hourStr}:${minStr}`); // Tosses perfectly formatted string (like "14:20") into our output array!
      }
    }
    return slots; // Sends the massive list of times straight to the HTML rendering below.
  };

  // ==========================================
  // 🚀 The Submit Action (Firing the payload)
  // ==========================================
  const handleBookingSubmit = (e) => {
    e.preventDefault(); // Prevents the webpage from instantly refreshing (HTML forms do that by default).
    
    // Double-check they filled everything out
    if (!selectedDate || !selectedTime || !userName) {
      alert("Udfyld venligst dato, tidspunkt og dit navn.");
      return; 
    }

    // Transform raw boring computer date string ('2023-05-14') into human readable Danish! (e.g. 'fre. 14. maj 2023')
    const dateObj = new Date(selectedDate);
    const formattedDate = dateObj.toLocaleDateString('da-DK', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

    // Format the specific WhatsApp string identically every time
    const phoneNumber = "4542309307"; 
    const messageTemplate = `Hej i-KLIP! Jeg vil gerne bestille en tid:
*Dato:* ${formattedDate}
*Tidspunkt:* kl. ${selectedTime}
*Navn:* ${userName}`;

    // Computers can't naturally read spaces or special characters in Web Links, so "encodeURIComponent" 
    // seamlessly converts spaces into safe %20 codes! Then we pop open a new window pointing straight to WhatsApp.
    const encodedMessage = encodeURIComponent(messageTemplate);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  // ==========================================
  // 🖥️ The HTML Output (What the user actually sees)
  // ==========================================
  return (
    <div className="booking-form-box">
      <h3 className="booking-main-title">Book en Tid</h3>
      <p className="booking-instructions">Vælg dato og tid for at sende en bookinganmodning via WhatsApp.</p>
      
      <form className="booking-input-layout" onSubmit={handleBookingSubmit}>
        
        {/* -- Standard HTML5 Date Picker -- */}
        <div className="input-field-group">
          <label><FaCalendarAlt /> Vælg Dato</label>
          <input 
            type="date" 
            min={today} // Locks out the past days thanks to the "today" constant we built above!
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)} // Update React's memory to exactly what they pick
            className="modern-text-input"
            required
          />
        </div>

        {/* -- The Fancy Generated Time Buttons -- */}
        {/* The && statement means: "If selectedDate exists in memory, THEN render the next block!" */}
        {selectedDate && (
          <div className="input-field-group sleek-fade-in-animation">
            <label><FaClock /> Ledige Tider ({availableSlots.length > 0 ? availableSlots.length + ' tider' : 'Lukket'})</label>
            
            {/* If our Math logic above returned 0 slots (Sunday), render this red warning instead. */}
            {availableSlots.length === 0 ? (
              <div className="sunday-closed-warning">Salonen har lukket på denne dato (Søndag).</div>
            ) : (
              <div className="available-times-grid">
                {/* Loop out every available slot exactly like we looped the Prices on the front page! */}
                {availableSlots.map(slot => (
                  <button 
                    type="button"
                    key={slot} 
                    // This clever chunk checks if THIS exact button matches the time currently inside React's memory.
                    // If it does, we inject an extra '.clicked-active' class to permanently turn it green!
                    className={`time-button ${selectedTime === slot ? 'clicked-active' : ''}`}
                    onClick={() => setSelectedTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* -- Client Name Input -- */}
        {/* Don't even show the Name input box until they have successfully picked a valid Time Slot! */}
        {selectedTime && (
          <div className="input-field-group sleek-fade-in-animation">
            <label><FaUser /> Dit Navn</label>
            <input 
              type="text" 
              placeholder="F.eks. Anders Andersen" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="modern-text-input"
              required
            />
          </div>
        )}

        {/* -- The Big Send Action -- */}
        <button type="submit" className="main-action-button whatsapp-launch-button" disabled={!selectedTime || !userName || !selectedDate}>
          <FaWhatsapp size={20} /> Anmod om Booking
        </button>

      </form>
    </div>
  );
};

export default BookingWidget;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './styles.css';
import { RoomCard } from "./Components/Roomcard";
import { BookingList } from "./Components/BookingList";
import { BookingModal } from "./Components/BookingModel";
import img1 from './assets/22.jpg';
import img2 from './assets/3.jpg';
 function RoomBookingApp() {
  const navigate = useNavigate();

  // 🔹 Get profile from localStorage
  const profile = JSON.parse(localStorage.getItem("profile"));
  const sampleRooms = [
    {
      id: 1,
      name: "Cozy Single",
      price: 1200,
      beds: 1,
      desc: "A compact, comfortable single room — perfect for solo travelers.",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60",
    },
    {
      id: 2,
      name: "Deluxe Double",
      price: 2400,
      beds: 2,
      desc: "Spacious double room with a city view and modern amenities.",
      img: img1,
    },
    {
      id: 3,
      name: "Family Suite",
      price: 4200,
      beds: 3,
      desc: "Large suite with living area — ideal for families or groups.",
      img: img2,
    },
  ];

  const [rooms] = useState(sampleRooms);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Load saved bookings from localStorage (simple persistence for beginners)
    const saved = localStorage.getItem("rb_bookings");
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("rb_bookings", JSON.stringify(bookings));
  }, [bookings]);

  function openBooking(room) {
    setSelectedRoom(room);
    setShowModal(true);
  }

  function saveBooking(newBooking) {
    setBookings((prev) => [newBooking, ...prev]);
    setShowModal(false);
    setSelectedRoom(null);
  }

  function cancelBooking(id) {
    if (!confirm("Cancel this booking?")) return;
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }
   function handleLogout() {
    localStorage.removeItem("profile");
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <div className="rb-page">
      <header className="rb-container rb-header"  style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
        
        <h1 className="rb-title">Book Your Rooms In StayComfort</h1>
        <p className="rb-meta">Local demo · data stored in localStorage</p>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontWeight: "600" }}>
            👤 {profile?.fullName || "Guest"}
          </p>
          <button
            onClick={handleLogout}
            style={{
              marginTop: "6px",
              padding: "6px 12px",
              background: "#2af656ff",
              color: "#181717ff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>

      </header>

      <main className="rb-container rb-grid">
        <section>
          <h2 style={{fontSize: '20px', fontWeight: '700', marginBottom: '20px'}}>Available Rooms</h2>
          <div className="rb-rooms-grid">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} onBook={() => openBooking(room)} />
            ))}
          </div>
        </section>

        <aside className="rb-aside">
          <h2>Your Bookings</h2>
          <BookingList bookings={bookings} onCancel={cancelBooking} />
        </aside>
      </main>

      {showModal && selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setShowModal(false)}
          onSave={saveBooking}
        />
      )}

    
    </div>
  );
}



export default RoomBookingApp;

import { useState, useEffect } from 'react'

function App() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    console.log("Component প্রথমবার লোড হলো!");
  }, );

  return (
    <div>
      <p>মোট বুকিং: {bookings.length}</p>
    </div>
  )
}

export default App;
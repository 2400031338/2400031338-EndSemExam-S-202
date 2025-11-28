import React, { useState, useCallback } from "react";
import BookButton from "./BookButton";

export default function EventPortal() {
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [count, setCount] = useState(0);

  console.log("Parent Rendered!");

  // Memoized function for booking
  const handleBookEvent = useCallback(() => {
    if (!eventName || !eventDate) {
      alert("Please enter event name and date!");
      return;
    }

    console.log("Event Booked:");
    console.log("Name:", eventName);
    console.log("Date:", eventDate);

    alert(`Event "${eventName}" booked on ${eventDate}!`);
  }, [eventName, eventDate]);

  return (
    <div
      style={{
        padding: 20,
        width: 400,
        marginTop: 20,
        border: "2px solid black",
      }}
    >
      <h2>Event Booking Portal</h2>

      <label>Event Name:</label>
      <input
        type="text"
        value={eventName}
        onChange={(e) => setEventName(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />

      <label>Event Date:</label>
      <input
        type="date"
        value={eventDate}
        onChange={(e) => setEventDate(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 20 }}
      />

      <BookButton onBook={handleBookEvent} />

      <br />
      <br />

      {/* Button used to demonstrate performance */}
      <button onClick={() => setCount(count + 1)}>Re-render Parent</button>
      <p>Parent Re-render Count: {count}</p>
    </div>
  );
}

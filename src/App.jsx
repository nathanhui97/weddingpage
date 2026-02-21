import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventDetails from "./components/EventDetails";
import Schedule from "./components/Schedule";
import RsvpForm from "./components/RsvpForm";
import Footer from "./components/Footer";
import Divider from "./components/Divider";

export default function App() {
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main>
        <Hero />
        <Divider />
        <EventDetails />
        <Divider />
        <Schedule />
        <Divider />
        <RsvpForm
          submitted={rsvpSubmitted}
          onSubmit={() => setRsvpSubmitted(true)}
        />
      </main>
      <Footer />
    </div>
  );
}

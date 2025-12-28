import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Appointments from "./pages/Appointments";

function App() {
  const [appointments, setAppointments] = useState([]);

  const addAppointment = (data) => {
    setAppointments([...appointments, data]);
  };

  return (
    <>
      <Navbar />
      <Home addAppointment={addAppointment} />
      <Appointments appointments={appointments} />
    </>
  );
}

export default App;

import { useState } from "react";
import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";
import AppointmentForm from "../components/AppointmentForm";

const Home = ({ addAppointment }) => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <div style={styles.container}>
      <h2>Available Doctors</h2>

      <div style={styles.grid}>
        {doctors.map((doc) => (
          <DoctorCard
            key={doc.id}
            doctor={doc}
            onBook={setSelectedDoctor}
          />
        ))}
      </div>

      {selectedDoctor && (
        <AppointmentForm
          doctor={selectedDoctor}
          onSave={addAppointment}
        />
      )}
    </div>
  );
};

const styles = {
  container: { padding: "20px" },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  }
};

export default Home;

import { useState } from "react";

const AppointmentForm = ({ doctor, onSave }) => {
  const [patient, setPatient] = useState("");
  const [slot, setSlot] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patient || !slot) return alert("Fill all fields");

    onSave({
      patient,
      doctor: doctor.name,
      slot
    });

    setPatient("");
    setSlot("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Book with {doctor.name}</h3>

      <input
        placeholder="Patient Name"
        value={patient}
        onChange={(e) => setPatient(e.target.value)}
      />

      <select value={slot} onChange={(e) => setSlot(e.target.value)}>
        <option value="">Select Slot</option>
        {doctor.slots.map((s, i) => (
          <option key={i} value={s}>{s}</option>
        ))}
      </select>

      <button type="submit">Confirm</button>
    </form>
  );
};

const styles = {
  form: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  }
};

export default AppointmentForm;

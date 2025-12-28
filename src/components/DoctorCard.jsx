const DoctorCard = ({ doctor, onBook }) => {
  return (
    <div style={styles.card}>
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <button onClick={() => onBook(doctor)}>Book Appointment</button>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    width: "250px"
  }
};

export default DoctorCard;

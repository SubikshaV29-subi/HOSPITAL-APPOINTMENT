const Appointments = ({ appointments }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Appointments</h2>

      {appointments.length === 0 && <p>No appointments yet</p>}

      {appointments.map((a, i) => (
        <div key={i} style={styles.item}>
          <strong>{a.patient}</strong> → {a.doctor} ({a.slot})
        </div>
      ))}
    </div>
  );
};

const styles = {
  item: {
    padding: "10px",
    borderBottom: "1px solid #ccc"
  }
};

export default Appointments;

import Navbar from '../../components/Navbar/Navbar.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import AppointmentForm from '../../components/AppointmentForm/AppointmentForm.jsx';
import './Appointment.css';

const Appointment = () => {
  return (
    <>
      <Navbar />
      <main className="container appointment-page">
        <h1 className="page-title">Agendar Cita</h1>
        <AppointmentForm />
      </main>
      <Footer />
    </>
  );
};

export default Appointment;
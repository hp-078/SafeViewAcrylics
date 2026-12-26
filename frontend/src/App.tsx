import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;

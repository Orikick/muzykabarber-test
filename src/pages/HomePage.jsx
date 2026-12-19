import Hero from '../components/home/Hero.jsx';
import About from '../components/home/About.jsx';
import ServicesList from '../components/home/ServicesList.jsx';
import HaircutsSection from '../components/home/HaircutsSection.jsx';
import BarbersSlider from '../components/home/BarbersSlider.jsx';
import Certificate from '../components/home/Certificate.jsx';
import Contacts from '../components/home/Contacts.jsx';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ServicesList />
      <HaircutsSection />
      <BarbersSlider />
      <Certificate />
      <Contacts />
    </>
  );
}

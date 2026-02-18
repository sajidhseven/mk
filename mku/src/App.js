import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import WelcomeSection from "./components/WelcomeSection";
import Footer from "./components/Footer";
import UpcomingEvents from "./components/UpcomingEvents";
import "./style.css";

function App() {
  return (
    <>
      <Header />
      <WelcomeSection />
      <UpcomingEvents/>
      <HeroSection />
      <Footer />
    </>
  );
}

export default App;

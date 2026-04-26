import "@/App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import { ToastProvider } from "./components/ToastContext";

function App() {
  return (
    <ToastProvider>
      <div className="App" data-testid="app-root">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Products />
          <WhyChooseUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <Toast />
      </div>
    </ToastProvider>
  );
}

export default App;

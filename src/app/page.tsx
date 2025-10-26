import Navbar from "~/components/Navbar";
import Headline from "~/components/Headline";
import Services from "~/components/Services";
import Guarantees from "~/components/Guarantees";
import Works from "~/components/Works";
import Schema from "~/components/Schema";
import ContactUs from "~/components/ContactUs";
import AboutUs from "~/components/AboutUs";
import Footer from "~/components/Footer";

export default function HomePage() {
  return (
    <div className="App">
      <Navbar />
      <Headline />
      <Services />
      <Guarantees />
      <Works />
      <Schema />
      <ContactUs />
      <AboutUs />
      <Footer />
    </div>
  );
}

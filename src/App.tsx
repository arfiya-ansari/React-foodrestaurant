

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import Chefs from "./components/Chefs";
import Footer from "./components/Footer";


const App = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const SECTIONS = [
    {
      id: "hero",
      Component: () => <Hero scrollToSection={scrollToSection} />,
    },
    { id: "about", Component: About },
    { id: "menu", Component: MenuSection },
    { id: "chefs", Component: Chefs },
  ];

  return (
    <>
     {/* Add Header at the top */}
      <Header scrollToSection={scrollToSection} />

      {SECTIONS.map(({ id, Component }) => (
        <section key={id} id={id}>
          <Component />
        </section>
      ))}
       {/* Footer OUTSIDE sections */}
    <Footer />
    </>
  );
};

export default App;

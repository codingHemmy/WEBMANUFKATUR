import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Cursor from './components/Layout/Cursor';
import BentoGrid from './components/BentoGrid/BentoGrid';
import WorkSection from './components/Work/WorkSection';
import Footer from './components/Footer/Footer';
import Layout from './components/Layout/Layout';
import GradualBlur from './components/GradualBlur/GradualBlur';


function App() {
  return (
    <div className="app">
      <Cursor />
      <Layout>
        <Header />
        <main>
          <Hero />
          <BentoGrid />
          <WorkSection />
        </main>
        <Footer />
      </Layout>
      <GradualBlur
        target="page"
        position="bottom"
        height="5rem"
        strength={1.5}
        curve="bezier"
        zIndex={9999}
      />
    </div>
  );
}

export default App;

import { ThemeProvider } from '@/contexts/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Latest } from '@/sections/Latest';
import { Learning } from '@/sections/Learning';
import { Tools } from '@/sections/Tools';
import { MiniApps } from '@/sections/MiniApps';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Latest />
          <Learning />
          <Tools />
          <MiniApps />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;

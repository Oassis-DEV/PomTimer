import { TimerProvider } from './contexts/TimerContext';
import { Navbar } from './components/Navbar';
import { Clock } from './components/Clock';
import { Controls } from './components/Controls';
import { TimerDisplay } from './components/TimerDisplay';
import { About } from './components/About';
import { Links } from './components/Links';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

function Home() {
  return (
    <main className="timer-card">
      <Clock />
      <TimerDisplay />
      <Controls />
    </main>
  );
}

function AppContent() {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="content-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/links" element={<Links />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TimerProvider>
        <AppContent />
      </TimerProvider>
    </BrowserRouter>
  );
}

export default App;

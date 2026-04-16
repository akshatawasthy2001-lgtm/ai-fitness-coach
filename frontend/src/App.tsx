import { Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import LandingPage from '@/pages/LandingPage';
import Dashboard from '@/pages/Dashboard';
import Workouts from '@/pages/Workouts';
import Exercises from '@/pages/Exercises';
import Challenges from '@/pages/Challenges';
import Nutrition from '@/pages/Nutrition';
import AICoach from '@/components/AICoach';

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/exercises" element={<Exercises />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/nutrition" element={<Nutrition />} />
      </Routes>
      {/* AI Coach floating chat — visible on all pages */}
      <AICoach />
    </AppProvider>
  );
}

export default App;

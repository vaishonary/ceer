import LandingPage from './components/LandingPage';
import MobileLandingPage from './components/MobileLandingPage';

function App() {
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isMobile ? <MobileLandingPage /> : <LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

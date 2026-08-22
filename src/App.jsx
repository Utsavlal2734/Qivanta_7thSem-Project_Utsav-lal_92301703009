import React, { useState, Component } from 'react';
import Sidebar from './components/Sidebar';
import HomeView from './components/HomeView';
import TranslateView from './components/TranslateView';
import GestureDictionary from './components/GestureDictionary';
import AboutView from './components/AboutView';
import AnalyticsView from './components/AnalyticsView';
import CompanionOverlay from './components/CompanionOverlay';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Qivanta Error Boundary Caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', background: '#05060B', color: '#F8FAFC', minHeight: '100vh', fontFamily: 'sans-serif' }}>
          <h2 style={{ color: '#EF4444' }}>Qivanta UI Notice</h2>
          <pre style={{ background: '#0A0D18', padding: '16px', borderRadius: '12px', color: '#38BDF8', overflowX: 'auto', marginTop: '12px' }}>
            {this.state.error?.toString()}
          </pre>
          <button onClick={() => window.location.reload()} style={{ marginTop: '16px', padding: '10px 20px', borderRadius: '999px', background: '#FF6B6B', color: '#05060B', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
            Reload Qivanta
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isCompanionMode, setIsCompanionMode] = useState(false);
  const [currentGesture, setCurrentGesture] = useState({ gesture: 'Waiting for hands...', confidence: 0 });

  const handleNavigate = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <ErrorBoundary>
      <div className="app-container" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-deep)', color: 'var(--text-primary)' }}>
        
        {/* Left Cyber Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleNavigate}
        />

        {/* Main Workspace View */}
        <main style={{
          flex: 1,
          overflowY: 'auto',
          background: 'var(--bg-main)',
          minWidth: 0
        }}>
          {activeTab === 'home' && <HomeView onNavigate={handleNavigate} />}
          {activeTab === 'translate' && (
            <TranslateView 
              onToggleCompanion={() => setIsCompanionMode(!isCompanionMode)} 
              onGestureDetected={setCurrentGesture}
            />
          )}
          {activeTab === 'dictionary' && <GestureDictionary currentDetectedGesture={currentGesture} />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'about' && <AboutView />}
        </main>

        {/* Floating Companion Window */}
        {isCompanionMode && (
          <CompanionOverlay onClose={() => setIsCompanionMode(false)} />
        )}

      </div>
    </ErrorBoundary>
  );
}

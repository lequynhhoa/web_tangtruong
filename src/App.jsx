import { useState, useEffect } from 'react';
import './App.css';
import DataEntryForm from './components/DataEntryForm';
import GrowthChart from './components/GrowthChart';
import KidProfile from './components/KidProfile';
import LoginModal from './components/LoginModal';
import { Rocket, LogIn, LogOut } from 'lucide-react';

function App() {
  const KIDS = ["Lê Tiến Bách", "Lê Tiến Dũng"];
  const [activeKid, setActiveKid] = useState(KIDS[0]);
  
  // Use sessionStorage so they stay logged in if refreshing, but effectively unauthenticated
  // if they close the tab entirely.
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  });
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    sessionStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('isLoggedIn');
  };
  
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('growthRecords');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      [KIDS[0]]: [],
      [KIDS[1]]: []
    };
  });

  useEffect(() => {
    localStorage.setItem('growthRecords', JSON.stringify(records));
  }, [records]);

  const [avatars, setAvatars] = useState(() => {
    const saved = localStorage.getItem('growthAvatars');
    if (saved) return JSON.parse(saved);
    return {
      [KIDS[0]]: null,
      [KIDS[1]]: null
    };
  });

  useEffect(() => {
    localStorage.setItem('growthAvatars', JSON.stringify(avatars));
  }, [avatars]);

  const handleUpdateAvatar = (kidName, base64Str) => {
    setAvatars(prev => ({
      ...prev,
      [kidName]: base64Str
    }));
  };

  const handleAddRecord = (kidName, record) => {
    setRecords(prev => {
      // Sort immediately by date to ensure chart draws monotonically forward
      const newKidRecords = [...prev[kidName], record].sort((a, b) => new Date(a.date) - new Date(b.date));
      return {
        ...prev,
        [kidName]: newKidRecords
      };
    });
  };

  const handleEditRecord = (kidName, id, updatedRecord) => {
    setRecords(prev => {
      const recordsCopy = [...prev[kidName]];
      const index = recordsCopy.findIndex(r => r.id === id);
      if (index !== -1) {
        recordsCopy[index] = { ...recordsCopy[index], ...updatedRecord };
      }
      // Re-sort in case date changed
      recordsCopy.sort((a, b) => new Date(a.date) - new Date(b.date));
      return {
        ...prev,
        [kidName]: recordsCopy
      };
    });
  };

  const handleDeleteRecord = (kidName, id) => {
    setRecords(prev => ({
      ...prev,
      [kidName]: prev[kidName].filter(r => r.id !== id)
    }));
  }

  return (
    <div className="container">
      <header className="glass-header animate-slide-up" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '24px', right: '24px' }}>
          {isLoggedIn ? (
            <button onClick={handleLogout} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LogOut size={16} /> Thoát
            </button>
          ) : (
            <button onClick={() => setShowLoginModal(true)} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LogIn size={16} /> Quản trị
            </button>
          )}
        </div>
        <h1><Rocket size={40} color="#66fcf1" /> Trạm Không Gian Tăng Trưởng</h1>
        <p>Hành trình khám phá vũ trụ khôn lớn của Lê Tiến Bách & Lê Tiến Dũng</p>
      </header>

      <div className="tabs-container animate-slide-up" style={{animationDelay: '0.1s'}}>
        {KIDS.map(kid => (
          <button
            key={kid}
            className={`tab-btn ${activeKid === kid ? 'active' : ''}`}
            onClick={() => setActiveKid(kid)}
          >
            Phi Hành Gia: {kid}
          </button>
        ))}
      </div>

      <KidProfile 
        kidName={activeKid} 
        avatarBase64={avatars[activeKid]} 
        onUpdateAvatar={handleUpdateAvatar} 
        isLoggedIn={isLoggedIn} 
      />

      <div className={`dashboard-grid ${isLoggedIn ? 'logged-in' : ''}`}>
        {isLoggedIn && (
          <div className="animate-slide-up" style={{animationDelay: '0.2s'}}>
            <DataEntryForm kidName={activeKid} onAddRecord={handleAddRecord} />
          </div>
        )}
        <div className="animate-slide-up" style={{animationDelay: '0.3s'}}>
          <GrowthChart 
            records={records[activeKid] || []} 
            kidName={activeKid} 
            onDeleteRecord={isLoggedIn ? (id) => handleDeleteRecord(activeKid, id) : undefined} 
            onEditRecord={isLoggedIn ? (id, updated) => handleEditRecord(activeKid, id, updated) : undefined}
            isLoggedIn={isLoggedIn}
          />
        </div>
      </div>
      
      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

export default App;

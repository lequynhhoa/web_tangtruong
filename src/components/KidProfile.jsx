import { useRef } from 'react';
import { Settings, Image as ImageIcon, MapPin, Clock, Calendar, Weight } from 'lucide-react';

const STATIC_INFO = {
  "Lê Tiến Bách": {
    dob_duong: "20/11/2017",
    dob_am: "03/10/2017",
    time: "06:25 Sáng",
    weight: "3.3 kg",
    place: "Bệnh viện Trung ương Quân đội 108"
  },
  "Lê Tiến Dũng": {
    dob_duong: "16/07/2019",
    dob_am: "14/06/2019",
    time: "16:55 Chiều",
    weight: "3.5 kg",
    place: "Bệnh viện Phụ sản Trung ương"
  }
};

export default function KidProfile({ kidName, avatarBase64, onUpdateAvatar, isLoggedIn }) {
  const info = STATIC_INFO[kidName];
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 300;
        const MAX_HEIGHT = 300;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        onUpdateAvatar(kidName, dataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="white-card animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px', position: 'relative' }}>
      
      {/* Container chung cho avatar và thông tin */}
      <div style={{ display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
        
        {/* Phần Avatar */}
        <div style={{ position: 'relative', width: '140px', height: '140px', flexShrink: 0 }}>
          {avatarBase64 ? (
            <img 
              src={avatarBase64} 
              alt={kidName} 
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '4px solid var(--space-accent)', boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }} 
            />
          ) : (
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid var(--border-light)' }}>
              <ImageIcon size={48} color="#94a3b8" />
            </div>
          )}
          
          {isLoggedIn && (
            <button 
              onClick={() => fileInputRef.current?.click()}
              style={{ position: 'absolute', bottom: '4px', right: '4px', background: 'var(--space-accent)', color: 'white', border: '3px solid white', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}
              title="Cập nhật ảnh đại diện"
            >
              <Settings size={20} />
            </button>
          )}
          <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" style={{ display: 'none' }} />
        </div>

        {/* Phần thông tin (Hồ sơ) */}
        <div style={{ flex: '1 1 300px', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ color: 'var(--space-accent)', marginBottom: '16px', fontSize: '1.8rem', textAlign: 'center', textShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            Phi Hành Gia: {kidName}
          </h2>
          
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '20px',
            backgroundColor: 'rgba(248, 250, 252, 0.8)',
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid var(--border-light)',
            width: '100%'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: '1 1 120px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)', marginBottom: '8px' }}>
                <Calendar size={18} color="var(--space-glow)" />
                <strong style={{ fontSize: '0.9rem' }}>Ngày ra đời</strong>
              </div>
              <strong style={{ color: 'var(--space-accent)', fontSize: '1.2rem', marginBottom: '4px' }}>{info.dob_duong} (Dương)</strong>
              <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{info.dob_am} (Âm)</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: '1 1 120px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)', marginBottom: '8px' }}>
                <Clock size={18} color="var(--space-glow)" />
                <strong style={{ fontSize: '0.9rem' }}>Giờ hạ cánh</strong>
              </div>
              <strong style={{ color: '#ef4444', fontSize: '1.3rem' }}>{info.time}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: '1 1 120px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)', marginBottom: '8px' }}>
                <Weight size={18} color="var(--space-glow)" />
                <strong style={{ fontSize: '0.9rem' }}>Cân nặng lọt lòng</strong>
              </div>
              <strong style={{ color: 'var(--text-dark)', fontSize: '1.1rem' }}>{info.weight}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: '1 1 150px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)', marginBottom: '8px' }}>
                <MapPin size={18} color="var(--space-glow)" />
                <strong style={{ fontSize: '0.9rem' }}>Trạm xuất phát</strong>
              </div>
              <span style={{ color: 'var(--text-dark)', fontSize: '1rem', fontWeight: 500 }}>{info.place}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

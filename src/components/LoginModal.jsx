import { useState } from 'react';
import { Lock, X } from 'lucide-react';

export default function LoginModal({ onLogin, onClose }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const msgUint8 = new TextEncoder().encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');

      // Hash của "shbd"
      if (hashHex === 'c1111f26c8710efb678df1154bd4cef81adb287612b2555f75b2e4f45efa64cc') {
        onLogin();
        onClose();
      } else {
        setError(true);
        setPassword('');
      }
    } catch (err) {
      console.error("Crypto error: ", err);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="white-card animate-slide-up" style={{ width: '90%', maxWidth: '400px', position: 'relative', animationDuration: '0.3s' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', color: 'var(--text-light)' }}
        >
          <X size={24} />
        </button>
        
        <div style={{ textAlign: 'center', marginBottom: '24px', color: 'var(--space-accent)' }}>
          <Lock size={48} style={{ marginBottom: '16px' }} />
          <h2>Đăng Nhập Quản Trị</h2>
          <p style={{ color: 'var(--text-light)' }}>Vui lòng nhập mật khẩu để thêm hoặc sửa dữ liệu</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="password" 
              className="form-input" 
              value={password}
              onChange={e => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Mật khẩu bảo mật"
              autoFocus
            />
          </div>
          {error && <p style={{ color: '#ef4444', marginBottom: '16px', fontSize: '0.9rem', textAlign: 'center' }}>Mật khẩu không chính xác!</p>}
          <button type="submit" className="btn-primary">
            Truy Cập Hệ Thống
          </button>
        </form>
      </div>
    </div>
  );
}

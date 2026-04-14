import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function DataEntryForm({ kidName, onAddRecord }) {
  const [date, setDate] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !height || !weight) return;

    onAddRecord(kidName, {
      id: Date.now().toString(),
      date,
      height: parseFloat(height),
      weight: parseFloat(weight)
    });
    
    // Reset except date which might be useful to keep for next entry
    setHeight('');
    setWeight('');
  };

  return (
    <div className="white-card">
      <h2 style={{ color: 'var(--space-accent)' }}>Cập Nhật Chỉ Số</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>Ghi lại sự tăng trưởng của {kidName}</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tháng / Năm (Ngày đo)</label>
          <input 
            type="date" 
            className="form-input" 
            value={date} 
            onChange={e => setDate(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Chiều cao (cm)</label>
          <input 
            type="number" 
            step="0.1"
            className="form-input" 
            value={height} 
            onChange={e => setHeight(e.target.value)}
            placeholder="VD: 110.5"
            required
          />
        </div>
        <div className="form-group">
          <label>Cân nặng (kg)</label>
          <input 
            type="number" 
            step="0.1"
            className="form-input" 
            value={weight} 
            onChange={e => setWeight(e.target.value)}
            placeholder="VD: 18.2"
            required
          />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: '24px' }}>
          <Plus size={20} /> Lưu Dữ Liệu
        </button>
      </form>
    </div>
  );
}

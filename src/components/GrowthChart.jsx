import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Trash2, Edit2, X, Save } from 'lucide-react';

export default function GrowthChart({ records, kidName, onDeleteRecord, onEditRecord, isLoggedIn }) {
  const [timeFilter, setTimeFilter] = useState('all');
  const [editingRecord, setEditingRecord] = useState(null);

  const getFilteredRecords = () => {
    if (!records) return [];
    if (timeFilter === 'all') return records;
    const limit = parseInt(timeFilter, 10);
    return records.slice(-limit);
  };

  const currentData = getFilteredRecords();
  const hasData = currentData && currentData.length > 0;
  
  const tableData = [...currentData].reverse();

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingRecord.date || !editingRecord.height || !editingRecord.weight) return;
    
    // Parse types
    const updated = {
      ...editingRecord,
      height: parseFloat(editingRecord.height),
      weight: parseFloat(editingRecord.weight)
    };
    
    onEditRecord(updated.id, updated);
    setEditingRecord(null);
  };

  return (
    <div className="white-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      
      {/* Giao diện chỉnh sửa (Modal mini đè lên bảng) */}
      {editingRecord && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.95)', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'inherit' }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid var(--border-light)', width: '90%', maxWidth: '350px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ color: 'var(--space-accent)', margin: 0 }}>Chỉnh Sửa Dữ Liệu</h3>
              <button 
                onClick={() => setEditingRecord(null)} 
                style={{ background: 'transparent', color: 'var(--text-light)', padding: 0 }}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Ngày đo</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={editingRecord.date} 
                  onChange={e => setEditingRecord({...editingRecord, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Chiều cao (cm)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  className="form-input" 
                  value={editingRecord.height} 
                  onChange={e => setEditingRecord({...editingRecord, height: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Cân nặng (kg)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  className="form-input" 
                  value={editingRecord.weight} 
                  onChange={e => setEditingRecord({...editingRecord, weight: e.target.value})}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '16px' }}>
                <Save size={18} /> Lưu Thay Đổi
              </button>
            </form>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ color: 'var(--space-accent)' }}>Biểu Đồ Theo Dõi</h2>
          <p style={{ color: 'var(--text-light)', margin: 0 }}>Xu hướng phát triển của {kidName}</p>
        </div>
        
        {records && records.length > 0 && (
          <select 
            value={timeFilter} 
            onChange={(e) => setTimeFilter(e.target.value)}
            style={{ 
              padding: '8px 12px', 
              borderRadius: '8px', 
              border: '1px solid var(--border-light)',
              backgroundColor: 'white',
              cursor: 'pointer',
              fontWeight: 600,
              color: 'var(--text-dark)'
            }}
          >
            <option value="6">6 lần gần nhất</option>
            <option value="12">1 năm gần nhất (12 lần)</option>
            <option value="all">Tất cả dữ liệu</option>
          </select>
        )}
      </div>
      
      <div style={{ flex: 1, minHeight: '300px', marginBottom: '24px' }}>
        {hasData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={currentData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis yAxisId="left" stroke="#3b82f6" label={{ value: 'Chiều cao (cm)', angle: -90, position: 'insideLeft', fill: '#3b82f6', offset: 10 }} />
              <YAxis yAxisId="right" orientation="right" stroke="#8b5cf6" label={{ value: 'Cân nặng (kg)', angle: -90, position: 'insideRight', fill: '#8b5cf6', offset: 10 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Line yAxisId="left" type="monotone" dataKey="height" name="Chiều cao (cm)" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 8 }} />
              <Line yAxisId="right" type="monotone" dataKey="weight" name="Cân nặng (kg)" stroke="#8b5cf6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', border: '2px dashed #e2e8f0', borderRadius: '12px', textAlign: 'center', padding: '0 20px' }}>
            Chưa có dữ liệu nào của {kidName} được ghi lại.<br/> Vui lòng cập nhật bên trái!
          </div>
        )}
      </div>

      <div>
        <h3 style={{ color: 'var(--text-dark)', fontSize: '1.1rem', marginBottom: '12px' }}>Nhật Ký (Mới nhất ở trên)</h3>
        {hasData ? (
          <div style={{ overflowX: 'auto', maxHeight: '300px', overflowY: 'auto' }}>
            <table className="history-table">
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1, boxShadow: '0 2px 4px -2px rgba(0,0,0,0.1)' }}>
                <tr>
                  <th>Ngày đo</th>
                  <th>Chiều cao (cm)</th>
                  <th>Cân nặng (kg)</th>
                  {isLoggedIn && <th>Thao tác</th>}
                </tr>
              </thead>
              <tbody>
                {tableData.map((row) => (
                  <tr key={row.id}>
                    <td>{row.date}</td>
                    <td style={{ fontWeight: 'bold', color: '#3b82f6' }}>{row.height}</td>
                    <td style={{ fontWeight: 'bold', color: '#8b5cf6' }}>{row.weight}</td>
                    {isLoggedIn && (
                      <td>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          <button 
                            style={{ background: '#3b82f6', color: 'white', padding: '6px 10px', borderRadius: '6px', border: 'none', cursor: 'pointer' }}
                            onClick={() => setEditingRecord(row)}
                            title="Sửa dữ liệu này"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            className="btn-danger" 
                            onClick={() => onDeleteRecord(row.id)}
                            title="Xóa điểm dữ liệu này"
                            style={{ padding: '6px 10px' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', textAlign: 'center' }}>Danh sách trống</p>
        )}
      </div>
    </div>
  );
}

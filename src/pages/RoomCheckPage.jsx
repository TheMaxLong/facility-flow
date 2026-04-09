import { useState, useMemo } from 'react';
import { ROOMS, GROUPS, DAYS } from '../lib/checklistData';
import RoomChecklist from '../components/RoomChecklist';

const mono = "'JetBrains Mono', 'Courier New', monospace";
const today = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1] || 'M';

function loadChecks() {
  try {
    const saved = localStorage.getItem('masterchecklist');
    return saved ? JSON.parse(saved) : {};
  } catch { return {}; }
}

function saveChecks(checks) {
  localStorage.setItem('masterchecklist', JSON.stringify(checks));
}

export default function RoomCheckPage() {
  const [activeRoom, setActiveRoom] = useState('F8');
  const [activeDay, setActiveDay] = useState(today);
  const [checks, setChecks] = useState(loadChecks);
  const [showExport, setShowExport] = useState(false);

  const room = ROOMS.find(r => r.id === activeRoom);

  const roomChecks = checks[activeRoom] || {};

  const toggle = (itemIdx, day) => {
    const next = {
      ...checks,
      [activeRoom]: {
        ...roomChecks,
        [itemIdx]: {
          ...(roomChecks[itemIdx] || {}),
          [day]: !(roomChecks[itemIdx]?.[day]),
        }
      }
    };
    setChecks(next);
    saveChecks(next);
  };

  const buildExport = () => {
    let text = `MASTER CHECKLIST EXPORT\nGenerated: ${new Date().toLocaleString()}\n\n`;
    ROOMS.forEach(r => {
      const rc = checks[r.id] || {};
      text += `═══ ${r.label} ═══\n`;
      r.items.forEach((item, idx) => {
        const days = DAYS.map(d => `${d}:${rc[idx]?.[d] ? '✓' : '✗'}`).join('  ');
        text += `  ${item.padEnd(45)} ${days}\n`;
      });
      text += '\n';
    });
    return text;
  };

  const downloadTxt = () => {
    const text = buildExport();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `checklist-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    if (!window.confirm('Clear ALL checks? This cannot be undone.')) return;
    setChecks({});
    saveChecks({});
  };

  // Progress per room
  const roomProgress = (roomId) => {
    const r = ROOMS.find(x => x.id === roomId);
    const rc = checks[roomId] || {};
    const total = r.items.length * DAYS.length;
    const done = Object.values(rc).reduce((a, dm) => a + Object.values(dm).filter(Boolean).length, 0);
    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', fontFamily: mono, color: '#e8e8e8' }}>

      {/* Top bar */}
      <div style={{ borderBottom: '2px solid #222', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '1px', margin: 0 }}>MASTER CHECKLIST</h1>
          <p style={{ fontSize: '10px', color: '#555', margin: '2px 0 0', letterSpacing: '0.5px' }}>DAILY ROOM INSPECTION</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Btn onClick={downloadTxt} style={{ background: '#1a4a2a', borderColor: '#2a6a3a', padding: '8px 14px' }}>⬇ .TXT</Btn>
          <Btn onClick={() => { setShowExport(true); }} style={{ background: '#1a2a4a', borderColor: '#2a3a6a', padding: '8px 14px' }}>PREVIEW</Btn>
          <Btn onClick={clearAll} style={{ background: '#3a1a1a', borderColor: '#5a2a2a', padding: '8px 14px', fontSize: '10px' }}>CLEAR</Btn>
        </div>
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 62px)' }}>

        {/* Sidebar */}
        <div style={{ width: '120px', flexShrink: 0, borderRight: '1px solid #1e1e1e', padding: '12px 0', overflowY: 'auto' }}>
          {GROUPS.map(group => (
            <div key={group.key} style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '9px', color: '#444', textTransform: 'uppercase', letterSpacing: '1px', padding: '0 12px 6px' }}>
                {group.label}
              </div>
              {group.ids.map(id => {
                const pct = roomProgress(id);
                return (
                  <button
                    key={id}
                    onClick={() => setActiveRoom(id)}
                    style={{
                      display: 'block', width: '100%', padding: '8px 12px',
                      background: activeRoom === id ? '#1a1a1a' : 'transparent',
                      border: 'none',
                      borderLeft: `2px solid ${activeRoom === id ? '#4a9eff' : 'transparent'}`,
                      color: activeRoom === id ? '#e8e8e8' : '#666',
                      fontFamily: mono, fontSize: '12px', fontWeight: 700,
                      cursor: 'pointer', textAlign: 'left',
                      letterSpacing: '0.5px',
                    }}
                  >
                    <div>{id}</div>
                    {pct > 0 && (
                      <div style={{ fontSize: '9px', color: pct === 100 ? '#4a9e4a' : '#4a9eff', marginTop: '2px' }}>
                        {pct}%
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: '20px', overflowX: 'auto' }}>
          <div style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px', marginBottom: '4px', color: '#fff' }}>
            {room?.label}
          </div>
          <div style={{ fontSize: '10px', color: '#555', marginBottom: '20px', letterSpacing: '0.5px' }}>
            {room?.group} ROOM · {room?.items.length} ITEMS
          </div>

          {room && (
            <RoomChecklist
              room={room}
              checks={roomChecks}
              onToggle={toggle}
              activeDay={activeDay}
              onDayChange={setActiveDay}
            />
          )}
        </div>
      </div>

      {/* Export modal */}
      {showExport && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.93)', zIndex: 2000, padding: '16px', overflow: 'auto' }}
          onClick={(e) => e.target === e.currentTarget && setShowExport(false)}
        >
          <div style={{ background: '#0e0e0e', border: '1px solid #333', padding: '16px', borderRadius: '2px', maxWidth: '600px', margin: '20px auto' }}>
            <div style={{ fontSize: '10px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Export Preview</div>
            <textarea
              readOnly
              value={buildExport()}
              style={{ ...inputStyle, width: '100%', height: '60vh', marginBottom: '12px', resize: 'none' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <Btn style={{ background: '#1a4a2a', borderColor: '#2a6a3a' }} onClick={() => { downloadTxt(); setShowExport(false); }}>⬇ Download .txt</Btn>
              <Btn onClick={() => setShowExport(false)}>Close</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Btn({ children, style = {}, disabled, onClick }) {
  return (
    <button disabled={disabled} onClick={onClick} style={{
      padding: '10px 16px', background: '#1a1a1a', border: '1px solid #333',
      color: '#e8e8e8', fontFamily: mono, fontSize: '11px',
      cursor: disabled ? 'not-allowed' : 'pointer', borderRadius: '2px',
      textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600,
      opacity: disabled ? 0.3 : 1, transition: 'all 0.15s', ...style,
    }}>
      {children}
    </button>
  );
}

const inputStyle = {
  width: '100%', background: '#1a1a1a', border: '1px solid #333',
  color: '#e8e8e8', padding: '10px', fontFamily: mono,
  fontSize: '12px', borderRadius: '2px', outline: 'none',
};
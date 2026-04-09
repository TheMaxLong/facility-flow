import { DAYS } from '../lib/checklistData';

const mono = "'JetBrains Mono', 'Courier New', monospace";

export default function RoomChecklist({ room, checks, onToggle, activeDay, onDayChange }) {
  const totalItems = room.items.length * DAYS.length;
  const checkedCount = Object.values(checks).reduce((acc, dayMap) =>
    acc + Object.values(dayMap).filter(Boolean).length, 0);

  return (
    <div>
      {/* Day selector */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {DAYS.map(day => (
          <button
            key={day}
            onClick={() => onDayChange(day)}
            style={{
              padding: '6px 12px',
              background: activeDay === day ? '#4a9eff' : '#1a1a1a',
              border: `1px solid ${activeDay === day ? '#4a9eff' : '#333'}`,
              color: activeDay === day ? '#000' : '#999',
              fontFamily: mono, fontSize: '11px', fontWeight: 700,
              cursor: 'pointer', borderRadius: '2px',
              textTransform: 'uppercase', letterSpacing: '0.5px',
            }}
          >{day}</button>
        ))}
        <div style={{ marginLeft: 'auto', fontSize: '11px', color: '#4a9eff', fontFamily: mono, display: 'flex', alignItems: 'center' }}>
          {checkedCount} / {totalItems}
        </div>
      </div>

      {/* Checklist table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: mono }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, textAlign: 'left', minWidth: '220px' }}>ITEM</th>
              {DAYS.map(day => (
                <th key={day} style={{ ...thStyle, width: '36px', color: activeDay === day ? '#4a9eff' : '#666' }}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {room.items.map((item, idx) => {
              const rowChecks = checks[idx] || {};
              const allChecked = DAYS.every(d => rowChecks[d]);
              return (
                <tr key={idx} style={{ borderBottom: '1px solid #1a1a1a' }}>
                  <td style={{
                    ...tdStyle, fontSize: '11px',
                    color: allChecked ? '#4a9e4a' : '#ccc',
                    paddingRight: '12px',
                  }}>
                    {allChecked && <span style={{ color: '#4a9e4a', marginRight: '6px' }}>✓</span>}
                    {item}
                  </td>
                  {DAYS.map(day => (
                    <td key={day} style={{ ...tdStyle, textAlign: 'center', background: activeDay === day ? '#111' : 'transparent' }}>
                      <input
                        type="checkbox"
                        checked={!!rowChecks[day]}
                        onChange={() => onToggle(idx, day)}
                        style={{ width: '16px', height: '16px', cursor: 'pointer', accentColor: '#4a9eff' }}
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  fontSize: '10px', color: '#666', textTransform: 'uppercase',
  letterSpacing: '0.5px', padding: '8px 4px', borderBottom: '1px solid #333',
  fontWeight: 600,
};

const tdStyle = {
  padding: '10px 4px',
};
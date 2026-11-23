import { vatDraft } from '../data/mock';
import { money } from '../lib/format';

export function VatSummary({ boxes = 5 }: { boxes?: number }) {
  return (
    <div className="card" style={{ boxShadow: 'none', overflow: 'hidden' }}>
      <table className="table">
        <tbody>
          {vatDraft.boxes.slice(0, boxes).map((b) => {
            const net = b.box === 5;
            return (
              <tr key={b.box} style={net ? { background: 'var(--green-50)' } : undefined}>
                <td style={{ width: 72 }} className="subtle">Box {b.box}</td>
                <td className={net ? 'strong' : ''}>{b.label}</td>
                <td className={`num ${net || b.box === 3 ? 'strong' : ''}`} style={net ? { fontSize: 16 } : undefined}>
                  {money(b.value)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import { Palette } from 'lucide-react';
import { Card } from './ui';
import { AccentSwatches, ModeSwitch } from './ThemePicker';

/** Settings-page card for choosing light/dark mode and the theme colour. */
export function AppearanceCard() {
  return (
    <Card title="Appearance" icon={<span className="ic-box ic-accent" style={{ width: 32, height: 32, borderRadius: 10 }}><Palette size={16} /></span>}>
      <div className="stack" style={{ gap: 18 }}>
        <div className="appearance-row">
          <div>
            <div className="strong">Colour mode</div>
            <div className="subtle">Auto follows your device setting.</div>
          </div>
          <ModeSwitch />
        </div>
        <div className="divider" />
        <div className="appearance-row">
          <div>
            <div className="strong">Theme colour</div>
            <div className="subtle">Used for buttons, highlights and charts.</div>
          </div>
          <AccentSwatches />
        </div>
      </div>
    </Card>
  );
}

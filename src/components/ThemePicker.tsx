import { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Palette, Sun } from 'lucide-react';
import { ACCENTS, useTheme, type ThemeMode } from '../context/ThemeContext';

const MODES: { id: ThemeMode; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'Auto', icon: Monitor },
];

/** Light / Dark / Auto segmented control. */
export function ModeSwitch() {
  const { mode, setMode } = useTheme();
  return (
    <div className="seg" role="radiogroup" aria-label="Colour mode">
      {MODES.map((m) => (
        <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className={mode === m.id ? 'on' : ''} onClick={() => setMode(m.id)}>
          <m.icon size={14} /> {m.label}
        </button>
      ))}
    </div>
  );
}

/** Accent colour swatches. */
export function AccentSwatches() {
  const { accent, setAccent } = useTheme();
  return (
    <div className="swatches" role="radiogroup" aria-label="Theme colour">
      {ACCENTS.map((a) => (
        <button key={a.id} type="button" role="radio" aria-checked={accent === a.id} className={`swatch ${accent === a.id ? 'on' : ''}`} onClick={() => setAccent(a.id)}>
          <i style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})` }}>{accent === a.id && <Check size={16} strokeWidth={3} />}</i>
          {a.label}
        </button>
      ))}
    </div>
  );
}

/** Quick sun/moon toggle. */
export function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const dark = resolved === 'dark';
  return (
    <button className="icon-btn" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

/** Palette button with a popover holding mode + accent choices. */
export function ThemePicker() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="theme-picker" ref={ref}>
      <button className="icon-btn" onClick={() => setOpen((o) => !o)} aria-label="Theme settings" aria-expanded={open} title="Theme">
        <Palette size={18} />
      </button>
      {open && (
        <div className="theme-pop" role="dialog" aria-label="Theme settings">
          <div>
            <h5>Appearance</h5>
            <ModeSwitch />
          </div>
          <div>
            <h5>Theme colour</h5>
            <AccentSwatches />
          </div>
        </div>
      )}
    </div>
  );
}

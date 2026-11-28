// Decorative emoji are hidden from screen readers; meaningful ones get a label.
export function EmojiIcon({ emoji, label, size = "1.5em" }: { emoji: string; label?: string; size?: string }) {
  return label ? (
    <span role="img" aria-label={label} style={{ fontSize: size }}>
      {emoji}
    </span>
  ) : (
    <span aria-hidden="true" style={{ fontSize: size }}>
      {emoji}
    </span>
  );
}

// Keeps only the last emoji typed, so picking a new one from the phone's emoji keyboard replaces the old one.
function lastGrapheme(text: string): string {
  const parts = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.trim())];
  return parts.length ? parts[parts.length - 1].segment : "";
}

export function EmojiField({ label, help, value, onChange }: { label: string; help: string; value: string; onChange: (emoji: string) => void }) {
  return (
    <label className="emoji-field">
      {label}
      <span className="emoji-field__row">
        <input className="emoji-input" required maxLength={16} value={value} onChange={(e) => onChange(lastGrapheme(e.target.value))} />
        <span className="muted">{help}</span>
      </span>
    </label>
  );
}

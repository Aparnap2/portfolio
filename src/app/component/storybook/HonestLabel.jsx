const styles = {
  Implemented: {
    borderColor: 'rgba(21, 128, 61, 0.35)',
    color: 'var(--color-success)',
    background: 'var(--color-success-dim)',
    label: 'Implemented in project',
  },
  Demonstration: {
    borderColor: 'rgba(29, 78, 216, 0.32)',
    color: 'var(--color-accent)',
    background: 'var(--color-accent-dim)',
    label: 'Demonstration',
  },
  Illustrative: {
    borderColor: 'rgba(29, 78, 216, 0.32)',
    color: 'var(--color-accent)',
    background: 'var(--color-accent-dim)',
    label: 'Illustrative',
  },
  Conceptual: {
    borderColor: 'rgba(194, 65, 12, 0.35)',
    color: 'var(--color-warning)',
    background: 'var(--color-warning-dim)',
    label: 'Conceptual',
  },
};

export default function HonestLabel({ kind, note }) {
  const s = styles[kind] || styles.Demonstration;
  return (
    <span
      role="note"
      aria-label={`${s.label}. ${note || ''}`}
      title={note}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
        padding: '0.2rem 0.65rem',
        borderRadius: '999px',
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        border: `1px solid ${s.borderColor}`,
        color: s.color,
        background: s.background,
        maxWidth: '100%',
      }}
    >
      {s.label}
    </span>
  );
}

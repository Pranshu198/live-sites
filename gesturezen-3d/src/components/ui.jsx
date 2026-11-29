export function Row({ label, hint, children }) {
  return (
    <div className="row">
      <label>{label}{hint && <span className="hint">{hint}</span>}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{children}</div>
    </div>
  )
}

export function Toggle({ value, onChange }) {
  return (
    <div className={'switch' + (value ? ' on' : '')} onClick={() => onChange(!value)} role="switch" aria-checked={!!value}>
      <i />
    </div>
  )
}

export function Slider({ value, onChange, min = 0, max = 1, step = 0.01, fmt }) {
  return (
    <>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))} />
      <span className="val">{fmt ? fmt(value) : value}</span>
    </>
  )
}

export function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
      ))}
    </select>
  )
}

export function Group({ title, icon, children, open = false }) {
  return (
    <details className="group" open={open}>
      <summary><span>{icon}</span>{title}</summary>
      <div className="inner">{children}</div>
    </details>
  )
}

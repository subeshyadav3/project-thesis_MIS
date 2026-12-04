import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const TOOLTIP_STYLE = {
  background: 'var(--color-surface-container-lowest)',
  border: '1px solid var(--color-outline-variant)',
  borderRadius: 10,
  color: 'var(--color-on-surface)',
  fontSize: 12,
  boxShadow: '0 10px 24px -8px rgba(15, 23, 42, 0.25)',
};

export default function PieChartCard({ title, data, minHeight = 220, innerRadius = 56, outerRadius = 84 }) {
  const total = data.reduce((sum, d) => sum + (Number(d.value) || 0), 0);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', marginBottom: 0 }}>
      <div className="card-header">
        <h3>{title}</h3>
        <span className="badge badge-primary" style={{ fontSize: 11 }}>{total} Total</span>
      </div>
      <div style={{ flex: 1, minHeight, position: 'relative' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="48%" innerRadius={innerRadius} outerRadius={outerRadius} paddingAngle={3} strokeWidth={0}>
              {data.map((d) => <Cell key={d.name} fill={d.color} />)}
            </Pie>
            <Tooltip contentStyle={TOOLTIP_STYLE} />
          </PieChart>
        </ResponsiveContainer>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            paddingBottom: 6,
          }}
        >
          <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-on-surface)', lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}>
            {total}
          </span>
          <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)' }}>
            Records
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', padding: '10px 0 4px' }}>
        {data.map((d) => {
          const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
          return (
            <div
              key={d.name}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'var(--color-surface-container-low)',
                border: '1px solid var(--color-outline-variant)',
                color: 'var(--color-on-surface)',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
              <span>{d.name}</span>
              <b style={{ fontVariantNumeric: 'tabular-nums' }}>{d.value}</b>
              <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>({pct}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

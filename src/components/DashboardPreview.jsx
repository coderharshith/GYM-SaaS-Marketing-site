import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const periodData = {
  week: {
    revenue: 128500,
    visits: 312,
    bars: [32, 48, 39, 67, 54, 82, 70],
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    caption: 'Collections · last 7 days',
    visitsNote: '↑ 15% today',
    sessions: 36,
  },
  month: {
    revenue: 482000,
    visits: 1248,
    bars: [47, 61, 53, 74, 68, 89, 97],
    labels: ['1', '5', '10', '15', '20', '25', '30'],
    caption: 'Collections · this month',
    visitsNote: '↑ 15% this period',
    sessions: 148,
  },
};

const members = [
  { name: 'Praveen Kumar', plan: '3 month plan', status: 'Active', due: '₹0 due' },
  { name: 'Sneha Rao', plan: 'Monthly plan', status: 'Renewal', due: '₹1,800' },
  { name: 'Arjun Reddy', plan: '3 month plan', status: 'Active', due: '₹0 due' },
];

const metrics = [
  { key: 'revenue', label: 'Revenue', kind: 'currency', note: '↑ 12% this period' },
  { key: 'members', label: 'Members', value: 248, note: '↑ 8% active' },
  { key: 'visits', label: 'Check-ins', note: '↑ 15% today' },
  { key: 'trainers', label: 'Trainers', value: 8, note: 'Schedules set' },
];

function formatValue(value, kind) {
  const formatted = new Intl.NumberFormat('en-IN').format(Math.round(value));
  return kind === 'currency' ? `₹${formatted}` : formatted;
}

export default function DashboardPreview({ active, variant = 'feature' }) {
  const rootRef = useRef(null);
  const [period, setPeriod] = useState('week');
  const [query, setQuery] = useState('');
  const [inView, setInView] = useState(false);
  const isVisible = active === undefined ? inView : active;
  const selected = periodData[period];
  const filteredMembers = useMemo(() => members.filter(member =>
    member.name.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  useEffect(() => {
    if (active !== undefined || !rootRef.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [active]);

  useGSAP(() => {
    if (!isVisible || !rootRef.current) return;
    const parts = rootRef.current.querySelectorAll('[data-dash-part]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(parts, { autoAlpha: 1, y: 0, scale: 1 });
      gsap.set(rootRef.current.querySelectorAll('.dash-bar'), { scaleY: 1, transformOrigin: 'bottom' });
      return;
    }
    gsap.fromTo(parts,
      { autoAlpha: 0, y: 18, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.72, stagger: 0.075, ease: 'power3.out', overwrite: true },
    );
    gsap.fromTo(rootRef.current.querySelectorAll('.dash-bar'),
      { scaleY: 0, transformOrigin: 'bottom' },
      { scaleY: 1, duration: 0.9, stagger: 0.07, delay: 0.35, ease: 'back.out(1.25)', overwrite: true },
    );
  }, { scope: rootRef, dependencies: [isVisible], revertOnUpdate: true });

  useGSAP(() => {
    if (!isVisible || !rootRef.current) return;
    // The preview remains self-contained; its period controls only change example UI data.
    const values = {
      revenue: selected.revenue,
      members: 248,
      visits: selected.visits,
      trainers: 8,
      sessions: selected.sessions,
    };
    Object.entries(values).forEach(([key, endValue]) => {
      const element = rootRef.current.querySelector(`[data-dash-value="${key}"]`);
      if (!element) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = formatValue(endValue, element.dataset.kind);
        element.dataset.currentValue = String(endValue);
        return;
      }
      const startValue = Number(element.dataset.currentValue || 0);
      const counter = { value: startValue };
      gsap.to(counter, {
        value: endValue,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => {
          element.textContent = formatValue(counter.value, element.dataset.kind);
          element.dataset.currentValue = String(counter.value);
        },
      });
    });
  }, { scope: rootRef, dependencies: [isVisible, period], revertOnUpdate: true });

  return (
    <div
      ref={rootRef}
      className={`dashboard-preview dashboard-${variant} ${isVisible ? 'dashboard-is-visible' : ''}`}
      role="region"
      aria-label="Interactive +togym gym management dashboard example"
      aria-hidden={active === false ? true : undefined}
      inert={active === false}
    >
      <div className="dash-topbar" data-dash-part>
        <div className="dash-brand"><span>+</span>togym</div>
        <nav className="dash-nav" aria-label="Dashboard preview navigation">
          <span className="dash-current">Overview</span><span>Members</span><span>Check-in</span><span>Billing</span><span>Reports</span>
        </nav>
        <span className="dash-workspace"><i /> Workspace</span>
      </div>
      <div className="dash-body">
        <aside className="dash-sidebar" data-dash-part>
          <span className="dash-overline">Gym overview</span>
          <strong className="dash-gym">Mysuru Gym Fitness</strong>
          <div className="dash-side-links"><span className="dash-side-active">Overview</span><span>Members</span><span>Check-ins</span><span>Billing &amp; dues</span><span>Trainers</span></div>
          <div className="dash-capacity">Floor capacity<strong>85% available</strong></div>
        </aside>
        <div className="dash-main">
          <div className="dash-toolbar" data-dash-part>
            <div><strong>Good morning</strong><span className="dash-sample">Example workspace · sample data</span></div>
            <div className="dash-period" role="group" aria-label="Choose dashboard reporting period">
              <button type="button" onClick={() => setPeriod('week')} aria-pressed={period === 'week'}>7 days</button>
              <button type="button" onClick={() => setPeriod('month')} aria-pressed={period === 'month'}>Month</button>
            </div>
          </div>
          <div className="dash-metrics">
            {metrics.map((metric, index) => (
              <article className="dash-card dash-stat" data-dash-part key={metric.key}>
                <span className="dash-stat-label">{metric.label}</span>
                <strong data-dash-value={metric.key} data-kind={metric.kind || ''} data-current-value="0">{metric.kind === 'currency' ? '₹0' : '0'}</strong>
                <small className={metric.key === 'visits' ? 'dash-visits-note' : ''}>{metric.key === 'visits' ? selected.visitsNote : metric.note}</small>
              </article>
            ))}
          </div>
          <div className="dash-panels">
            <article className="dash-card dash-chart-card" data-dash-part>
              <div className="dash-card-heading"><strong>Revenue analytics</strong><span>{selected.caption}</span></div>
              <div className="dash-chart" role="img" aria-label={`Revenue trend, ${period === 'week' ? 'last seven days' : 'this month'}`}>
                {selected.bars.map((bar, index) => (
                  <div className="dash-bar-wrap" key={`${period}-${index}`}>
                    <span className={`dash-bar ${index === selected.bars.length - 1 ? 'dash-bar-latest' : ''}`} style={{ height: `${bar}%` }} />
                    <small>{selected.labels[index]}</small>
                  </div>
                ))}
              </div>
            </article>
            <article className="dash-card dash-trainer-card" data-dash-part>
              <div className="dash-card-heading"><strong>Trainer spotlight</strong><span>{period === 'week' ? 'This week' : 'This month'}</span></div>
              <div className="dash-trainer"><span className="dash-avatar">KB</span><div><strong>Karthik Bhat</strong><small>Personal trainer</small></div><b>24 clients</b></div>
              <p>Sessions completed <strong data-dash-value="sessions" data-current-value="0">0</strong></p>
            </article>
          </div>
          <div className="dash-card dash-members" data-dash-part>
            <div className="dash-members-heading"><strong>Members to follow up</strong><input type="search" value={query} onChange={event => setQuery(event.target.value)} aria-label="Search sample members" placeholder="Search members" /></div>
            <div className="dash-table-head"><span>Member</span><span>Plan</span><span>Status</span><span>Due</span></div>
            {filteredMembers.length > 0 ? filteredMembers.map(member => (
              <div className="dash-member-row" key={member.name}><strong>{member.name}</strong><span>{member.plan}</span><span className={member.status === 'Active' ? 'dash-status-active' : 'dash-status-due'}>{member.status}</span><span>{member.due}</span></div>
            )) : <p className="dash-empty">No matching sample members</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

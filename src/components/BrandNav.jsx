import { useState } from 'react';

const links = [
  ['Story', '#home'],
  ['Platform', '#platform'],
  ['Features', '#features'],
  ['Contact', '#contact'],
];

export default function BrandNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="+togym home" onClick={() => setOpen(false)}>
        <span className="wordmark-plus">+</span><span>togym</span>
      </a>
      <button
        className={`menu-toggle ${open ? 'is-open' : ''}`}
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
      >
        <span /><span />
      </button>
      <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Request demo <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

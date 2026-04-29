import React from 'react'

const Navbar: React.FC = () => {
  const navLinks = [
    { href: '#muzey', label: 'Muzey' },
    { href: '#zallar', label: 'Zallar' },
    { href: '#taqdirlar', label: 'Taqdirlar' },
    { href: '#kitob', label: 'Xotira kitobi' },
    { href: '#rahbar', label: 'Rahbariyat' },
    { href: '#tashrif', label: 'Tashrif' },
  ]

  return (
    <nav className="main">
      <div className="nav-inner">
        <a href="#" className="brand">
          <div className="brand-mark">Q</div>
          <div className="brand-txt">
            <div className="t1">Qatagʻon qurbonlari xotirasi</div>
            <div className="t2">Andijon davlat universiteti muzeyi</div>
          </div>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a className="nav-cta" href="#tashrif">Tashrif buyuring</a>
      </div>
    </nav>
  )
}

export default Navbar
import React from 'react'

const Hero: React.FC = () => {
  const meta = [
    { k: 'Tashkil etilgan', v: '15-avgust, 2018' },
    { k: 'Boʻlimlar', v: '5 boʻlim · 7 zal' },
    { k: 'Xotira kitobi', v: '628 bet · 2025' },
  ]

  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-left fade-up">
          <div className="eyebrow">Andijon · 2018-yildan buyon</div>

          <h1 className="hero-title">
            Inson — <em>aziz,</em>
            <br />
            xotira — <em>muqaddas.</em>
          </h1>

          <p className="hero-sub">
            Zahiriddin Muhammad Bobur nomidagi Andijon davlat universiteti huzuridagi
            <strong> “Qatagʻon qurbonlari xotirasi” muzeyi</strong> — Chor istilosi va mustabid sovet tuzumi
            davrida adolatsizlik qurboni boʻlgan minglab yurtdoshlarimiz nomi, hayoti va merosini
            kelajak avlodlarga yetkazish maqsadida tashkil etilgan ilmiy-maʼrifiy markazdir.
          </p>

          <div className="hero-meta">
            {meta.map((item) => (
              <div className="item" key={item.k}>
                <span className="k">{item.k}</span>
                <span className="v">{item.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-side fade-up">
          <div className="mem-card" role="img" aria-label="Qatag'on qurbonlari xotirasi"></div>
          <div className="mem-quote">Ozodlik uchun kurashgan insonlar xotirasi xalqimiz qalbida mangu yashaydi.</div>
          <div className="mem-label">
            <div className="d">31<span style={{ fontSize: 20 }}>·</span>VIII</div>
            <div className="m">Xotira kuni</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
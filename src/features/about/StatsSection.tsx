import React from 'react'
import SectionHead from './SectionHead'

const stats = [
  { num: '100 000', sup: '+', label: 'Oʻzbekistonda qatagʻon qilingan yurtdoshlarimiz', year: '1937 — 1953' },
  { num: '10 700', sup: '', label: 'Olti oy ichida qamoqqa olingan shaxslar soni', year: '10·VIII·1937 — 01·I·1938' },
  { num: '3 613', sup: '', label: 'Oliy jazoga — otuvga hukm qilinganlar', year: '1937 — 1938' },
  { num: '1 500', sup: '+', label: 'Andijon viloyatidan qurbonlar — nomma-nom aniqlangan', year: 'Xotira kitobi, 2025' },
]

const Stats: React.FC = () => {
  return (
    <section className="stats">
      <div className="wrap">
        <SectionHead
          num="§ 02 / Statistika"
          title={<>Raqamlar <em>ortidagi</em> taqdirlar</>}
        />
      </div>
      <div className="wrap">
        <div className="stats-grid fade-up">
          {stats.map((stat, i) => (
            <div className="stat" key={i}>
              <div className="stat-num">{stat.num}{stat.sup && <sup>{stat.sup}</sup>}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-year">{stat.year}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
import React from 'react'
import SectionHead from './SectionHead'

interface Person {
  initials: string
  badge: string
  years: string
  name: string
  role: string
  text: string
  fate: string
}

const persons: Person[] = [
  {
    initials: 'A.B',
    badge: 'ARXIV',
    years: '1900–1950',
    name: 'Abdurahmon Berdiyev',
    role: 'Ziyoli',
    text: 'Hayot va faoliyati haqida qisqacha ma’lumot keltiriladi.',
    fate: 'Hamma uchun saboq bo‘lgan qiyinchiliklarga duch keldi.',
  },
  {
    initials: 'M.S',
    badge: 'DAST',
    years: '1922–1980',
    name: 'Munisa Sobirova',
    role: 'Maktab o‘qituvchisi',
    text: 'Uning ishi ham jamiyatga katta ta’sir ko‘rsatgan.',
    fate: 'Oilaviy va ijtimoiy muammolar sababiy hayot yo‘li.',
  },
  {
    initials: 'R.T',
    badge: 'FOND',
    years: '1875–1932',
    name: 'Rustam Toirov',
    role: 'Ishchi',
    text: 'Mehnat va fidoyilik bilan tanilgan.',
    fate: 'Mehnat sharoitlari tufayli kasbiga halok bo‘lgan.',
  },
]

const Taqdirlar: React.FC = () => {
  return (
    <section id="taqdirlar" className="taqdirlar">
      <div className="wrap">
        <SectionHead
          num="§ 04 / Taqdirlar"
          title={<><em>Taqdirlar</em> — har bir ism orqasida hayot</>}
        />

        <p className="tq-intro fade-up">
          Muzeymiz fondida saqlanayotgan ming-minglab hujjatlar orasidan eng ibratli,
          yoki aksincha, eng og‘ir taqdirlarni tanlab, jamoatchilikka yetkazib kelmoqdamiz.
          Bu — faqat andijonlik emas, butun millatning ma’naviy merosiga hissa qo‘shgan
          ziyolilar, din peshvolari, davlat arboblari va oddiy mehnatkashlarning fojiali yo‘li.
        </p>
      </div>

      <div className="tq-grid fade-up wrap">
        {persons.map((person) => (
          <article className="tq-card" key={person.name}>
            <div className="tq-photo">
              <div className="mono-plate">{person.initials}</div>
              <div className="tq-badge">{person.badge}</div>
              <div className="tq-years">{person.years}</div>
            </div>
            <div className="tq-body">
              <div className="tq-name">{person.name}</div>
              <div className="tq-role">{person.role}</div>
              <div className="tq-text">{person.text}</div>
              <div className="tq-fate"><strong>Taqdiri</strong>{person.fate}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Taqdirlar
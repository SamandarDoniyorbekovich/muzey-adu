import React from 'react'
import SectionHead from './SectionHead'

const events = [
  { date: '31 · Avgust · 2017', title: 'Prezident tashabbusi', desc: 'O‘zbekiston Respublikasi Prezidenti Sh. Mirziyoyev Toshkentdagi "Qatagʻon qurbonlari xotirasi" davlat muzeyiga tashrifi chogʻida viloyatlarda ham muzeylar tashkil etilishi kerakligini aytadi.' },
  { date: '22 · Noyabr · 2017', title: 'Vazirlar Mahkamasining 936-sonli qarori', desc: 'Oliy taʼlim muassasalari doirasida qatagʻon qurbonlari xotirasi muzeylarini tashkil etish chora-tadbirlari rasmiy ravishda tasdiqlandi.' },
  { date: '15 · Avgust · 2018', title: 'Andijon davlat universitetida muzey ochilishi', desc: 'Muzey rasman faoliyatini boshladi. Professor Rustambek Shamsutdinov direktor etib tayinlandi.' },
  { date: '19 · Iyul · 2024', title: 'PҚ-270-son qaror', desc: 'Siyosiy qatagʻon qurbonlari bo‘lgan yurtdoshlarimiz hayoti va faoliyatini o‘rganish bo‘yicha yangi dastur qabul qilindi.' },
]

const Timeline: React.FC = () => {
  return (
    <section className="timeline">
      <div className="wrap">
        <SectionHead num="§ 08 / Xronologiya" title={<>Muzey <em>tarixi</em></>} />
      </div>

      <div className="wrap">
        <div className="tl fade-up">
          {events.map((ev, i) => (
            <div className="tl-item" key={i}>
              <div className="tl-date">{ev.date}</div>
              <div className="tl-title">{ev.title}</div>
              <div className="tl-desc">{ev.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline

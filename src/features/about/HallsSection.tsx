import React from 'react'
import SectionHead from './SectionHead'

interface Hall {
  num: string
  period: string
  title: string
  desc: string
  wide?: boolean
}

const halls: Hall[] = [
  {
    num: 'I', period: '1865 — 1916',
    title: "Turkistonning Rossiya imperiyasi tomonidan bosib olinishi va xalq qoʻzgʻolonlari",
    desc: "Chor istilosi va unga qarshi ko'tarilgan qo'zg'olonlar: Po'latxon (1875–1876), Yetimxon (1878), Darvishxon (1885), 1898-yilgi Dukchi Eshon boshchiligidagi Andijon qo'zg'oloni va 1916-yilgi umumturkiston qo'zg'oloni hamda mardikorlikka olish jarayonlari bo'yicha hujjatli asoslar.",
    wide: true,
  },
  {
    num: 'II', period: '1917 — 1924',
    title: "Sovet hokimiyatiga qarshi kurash qurbonlari",
    desc: "Turkiston muxtoriyatining tugatilishi, andijonlik qo'rboshilar, xususiy mulkka tajovuz siyosati qurbonlari va Andijon jadidlari.",
  },
  {
    num: 'III', period: '1925 — 1936',
    title: `"Quloqlashtirish" kompaniyasi`,
    desc: `Milliy istiqlolchilar, "18lar guruhi", "Badriddinovchilar", "G'ayratlilar" ishlari, diniy ulamolar va kollektivlashtirish qurbonlari.`,
  },
  {
    num: 'IV', period: '1937 — 1938',
    title: `"Katta qirg'in" yillari`,
    desc: `"Uchlik" hukmi bilan otuvga va GULAG lagerlariga hukm qilingan minglab andijonliklar. Xotira kitobida 1500 dan ortiq nom aniqlangan.`,
  },
  {
    num: 'V', period: '1940 — 1953',
    title: "Urush va urushdan keyingi yillar qatag'onlari",
    desc: "Deportatsiya, Ikkinchi jahon urushi davridagi qatag'on, GULAG lageridagi andijonlik mahbuslarning taqdiri.",
  },
  {
    num: 'VI', period: '1983 — 1989',
    title: `"Paxta ishi" qurbonlari`,
    desc: "80-yillardagi soxta ishlar, o'zbek xalqining nomini qoralashga qaratilgan siyosiy qatag'on to'lqini va uning oqibatlari.",
  },
  {
    num: 'VII', period: '1991 — Bugun',
    title: "Mustaqil O'zbekistonda qatag'on qurbonlari xotirasini e'zozlash",
    desc: `Reabilitatsiya, haqiqatni tiklash, nomlarini oqlash, xotira kitoblari va "Shahidlar xotirasi" yodgorlik majmuasi. Bugungi avlodga yetkazilayotgan saboqlar va muzey jamoasining ilmiy tadqiqotlari.`,
    wide: true,
  },
]

const Halls: React.FC = () => {
  return (
    <section
      id="zallar"
      className="relative z-10"
      style={{ padding: '90px 0', maxWidth: '1280px', margin: '0 auto', paddingLeft: '28px', paddingRight: '28px' }}
    >
      <SectionHead
        num="§ 03 / Ekspozitsiya zallari"
        title={<>Yetti zal — <em style={{ fontStyle: 'italic', color: 'var(--oxblood)' }}>bir asr</em> xotirasi</>}
      />

      <div
        className="fade-up"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12,1fr)',
          gap: '22px',
        }}
      >
        {halls.map((hall) => (
          <article
            key={hall.num}
            className="relative cursor-pointer transition-all duration-300 border"
            style={{
              gridColumn: hall.wide ? 'span 8' : 'span 4',
              background: 'var(--paper-2)',
              padding: '34px 30px 30px',
              borderColor: 'rgba(20,18,16,.08)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.transform = 'translateY(-4px)'
              el.style.boxShadow = 'var(--shadow)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.transform = 'translateY(0)'
              el.style.boxShadow = 'none'
            }}
          >
            <div
              className="absolute"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '56px',
                color: 'var(--oxblood)',
                opacity: '.2',
                lineHeight: 1,
                top: '18px',
                right: '24px',
                fontWeight: 600,
              }}
            >
              {hall.num}
            </div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                letterSpacing: '.14em',
                color: 'var(--oxblood)',
                textTransform: 'uppercase',
                display: 'inline-block',
                padding: '5px 10px',
                border: '1px solid var(--oxblood)',
              }}
            >
              {hall.period}
            </span>
            <h4
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: hall.wide ? '30px' : '24px',
                lineHeight: '1.15',
                fontWeight: 600,
                marginTop: '28px',
                marginBottom: '14px',
                color: 'var(--ink)',
                paddingRight: '60px',
              }}
            >
              {hall.title}
            </h4>
            <p style={{ fontSize: '14.5px', color: 'var(--ink-2)', marginBottom: '16px' }}>
              {hall.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Halls
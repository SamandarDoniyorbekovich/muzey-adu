import React from 'react'
import SectionHead from './SectionHead'

const About: React.FC = () => {
  const paragraphs = [
    `O‘zbekiston Respublikasi Prezidenti Sh.M.Mirziyoyev 2017-yil 31-avgustda “Qatag‘on qurbonlari xotirasi” davlat muzeyiga tashrifi chog‘ida har bir viloyat markazida yoki universitet qoshida bunday muzey filiallari tashkil etilishi kerakligini alohida ta’kidlagan edi. Vazirlar Mahkamasining 2017-yil 22-noyabrdagi 936-sonli qarori asosida bu tashabbus yo‘lga qo‘yildi.`,
    `2018-yil 15-avgustda Andijon davlat universiteti tuzilmasida “Qatag‘on qurbonlari xotirasi” muzeyi katta tantana bilan ochildi. Bugungi kunda muzey 5 bo‘lim va 7 ekspozitsion zaldan iborat bo‘lib, XIX asr o‘rtalaridan XX asr oxirigacha bo‘lgan davrda qatag‘on qurboni bo‘lgan yurtdoshlarimizning hayoti, faoliyati va merosi haqidagi noyob eksponatlar, hujjatlar, fotosuratlar va ilmiy tadqiqotlarni jamoatchilikka yetkazib kelmoqda.`,
    `Muzeyning alohida doskasida 1937–1938-yillarda Andijon viloyatidan qatag‘on qilingan 1 500 dan ortiq jabrdiyda ism-familiyasi yozilgan. 2025-yilda esa muzey jamoasi tomonidan 628 betlik “Qatag‘on qurbonlari. Xotira kitobi. Andijon viloyati” nashrga tayyorlandi. Bu — faqat raqamlar emas, har biri o‘z taqdiri va armoniga ega bo‘lgan hayotlar xotirasidir.`,
  ]

  return (
    <section id="muzey" className="about wrap">
      <SectionHead
        num="§ 01 / Muzey haqida"
        title={<>Haqiqatni tiklash, <em>xotirani</em> abadiylashtirish</>}
      />

      <div className="about-grid">
        <div className="about-text">
          {paragraphs.map((p, i) => (
            <p key={i} className="fade-up" style={{ color: 'var(--ink-2)', fontSize: '17px', marginBottom: '18px' }}>
              {i === 0 ? (
                <>
                  <span className="dropcap" aria-hidden>
                    {p.charAt(0)}
                  </span>
                  {p.slice(1)}
                </>
              ) : (
                p
              )}
            </p>
          ))}
        </div>

        <aside className="callout fade-up">
          <div className="eyebrow">Prezident soʻzi</div>
          <h3 className="callout-quote">“Ajdodlarimizning Vatan tinchligi va ozodligi yoʻlidagi kurashi — bugungi kun yoshlari uchun ibrat maktabidir.”</h3>
          <p className="callout-text">Bu muzey mustabid tuzum davridagi qatagʻon siyosatining sabablari va fojiali oqibatlarini chuqur oʻrganish, uni tarixiy haqiqat nuqtai nazaridan yoritish maqsadida tashkil etilgan. Har bir hujjat, har bir ism — unutish mumkin boʻlmagan saboq.</p>
          <div className="sig">
            <div className="sig-avatar">Ш·М</div>
            <div>
              <div className="sig-name">Sh. M. Mirziyoyev</div>
              <div className="sig-role">Oʻzbekiston Respublikasi Prezidenti</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default About
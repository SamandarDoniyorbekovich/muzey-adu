import React from 'react'
import SectionHead from './SectionHead'
import images from '../../assets'

const Book: React.FC = () => {
  const meta = [
    { k: 'Hajmi', v: '628 bet' },
    { k: 'Davr', v: '1865–1991' },
    { k: 'Nashriyot', v: 'Matrix, Toshkent' },
    { k: 'Yil', v: '2025' },
  ]

  return (
    <section id="kitob" className="book">
      <div className="wrap">
        <SectionHead
          num="§ 05 / Xotira kitobi"
          title={<><em>Xotira kitobi</em> — Andijon viloyati</>}
          dark
        />
      </div>

      <div className="wrap">
        <div className="book-grid fade-up">
          <div className="book-visual" style={{ alignSelf: 'end', marginLeft: 36 }}>
            <div
              className="book-cover"
              style={{
                width: 240,
                height: 360,
                boxSizing: 'border-box',
                border: '1px solid rgba(168,137,63,.25)',
                boxShadow: '0 30px 80px -20px rgba(0,0,0,.7)',
                background: `linear-gradient(135deg,#5a1316 0%,#3a0c0f 50%,#2a0a0c 100%), url(${images.bookCover}) center/cover no-repeat`,
                position: 'relative',
                overflow: 'hidden',
                padding: '28px 20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', border: '2px solid rgba(168,137,63,.45)', display: 'grid', placeItems: 'center', color: 'var(--gold)', fontFamily: "'Cormorant Garamond', serif", fontSize: 22 }}>Q</div>
                <div style={{ marginTop: 16, paddingTop: 6, paddingLeft: 6, paddingRight: 6, textAlign: 'center', color: 'rgba(241,235,221,.85)', fontSize: 11, letterSpacing: '.06em', lineHeight: 1.2, textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
                  Vazirlar Mahkamasi huzuridagi<br/>
                  Qatagʻon qurbonlari xotirasi muzeyi<br/>
                  Andijon davlat universiteti
                </div>
              </div>

              <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: 'var(--gold)', lineHeight: 1, fontWeight: 600 }}>Qatagʻon<br/>Qurbonlari</div>
                <div style={{ height: 10 }} />
                <div style={{ fontStyle: 'italic', color: 'rgba(241,235,221,.8)', marginTop: 6, fontSize: 14 }}>Xotira kitobi</div>
              </div>
            </div>

      </div>

      <div className="book-info">
            <blockquote>
              “1865–1991-yillar davomida qatagʻon qurboni boʻlgan Andijon farzandlarining nomlari va taqdirlari bitta manbada jamlangan.”
            </blockquote>
            <p>
              Prezidentning 2020-yil 8-oktyabrdagi <strong>F-5598-son</strong> farmoyishi va 2024-yil 19-iyuldagi <strong>PҚ-270-son</strong> qarori asosida yaratilgan fundamental nashr. Professor Rustambek Shamsutdinov rahbarligidagi ilmiy jamoa tomonidan Moskva, Kiyev, Olmaota, Novosibirsk va O'zbekistonning barcha viloyatlari arxivlaridan to'plangan hujjatlar asosida tayyorlandi.
            </p>
            <p>
              Kitob Andijondagi 1898-yilgi qo'zg'olon ishtirokchilaridan tortib, 1937–1938 “Katta qirg'in” qurbonlari, kolhoz va quloqlashtirish davrining jabrdiydalari, 1940–1950 yillar va “Paxta ishi” qurbonlarigacha bo'lgan ma'lumotlarni qamrab oladi.
            </p>

            <div className="book-meta">
              {meta.map((item) => (
                <div className="book-meta-item" key={item.k}>
                  <div className="book-meta-k">{item.k}</div>
                  <div className="book-meta-v">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Book
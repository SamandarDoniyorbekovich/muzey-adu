import React from 'react'
import SectionHead from './SectionHead'

const Visit: React.FC = () => {
  return (
    <section id="tashrif" className="visit">
      <div className="wrap">
        <SectionHead num="§ 09 / Tashrif" title={<>Muzeyga <em>tashrif</em> buyuring</>} />

        <div className="visit-grid fade-up">
          <div className="visit-info">
            <h3>Andijon davlat universiteti huzuridagi muzey</h3>
            <p>Muzeyga tashrif — ilmiy ekskursiyalar, talabalar va o‘quvchilar uchun maxsus ma’ruza-seanslari, tadqiqotchilar uchun arxiv ishlari imkoniyati beradi. Tashriflar bepul, oldindan ro‘yxatdan o‘tish tavsiya etiladi.</p>

            <div className="visit-rows">
              <div className="visit-row">
                <div className="k">Manzil</div>
                <div className="v">Andijon shahri, Universitet ko‘chasi, 129<br/><small>Andijon davlat universiteti · Tarix fakulteti binosi</small></div>
              </div>
              <div className="visit-row">
                <div className="k">Ish vaqti</div>
                <div className="v">Dushanba — Juma · 09:00 — 17:00<br/><small>Shanba kuni oldindan kelishuv asosida</small></div>
              </div>
              <div className="visit-row">
                <div className="k">Kirish</div>
                <div className="v">Bepul<br/><small>Guruhli ekskursiyalar uchun oldindan murojaat qiling</small></div>
              </div>
            </div>
          </div>

          <div className="visit-card">
            <div>
              <div className="eyebrow">Tadqiqotchilar uchun</div>
              <h4>Xotira kitobi va elektron kutubxonaga murojaat</h4>
              <p>Muzey xodimlari ilmiy-tadqiqot ishlariga yordam beradi va arxivlardan ma’lumot izlashda maslahat ko‘rsatadi. Qatagʻon qurboni bo‘lgan yaqin insoningiz haqida ma’lumot qoldirishingiz mumkin.</p>
            </div>
            <a className="visit-btn" href="#">Maʼlumot qoldirish →</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Visit

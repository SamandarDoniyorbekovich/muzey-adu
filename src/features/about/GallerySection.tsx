import React from 'react'
import SectionHead from './SectionHead'

const Gallery: React.FC = () => {
  return (
    <section className="gallery">
      <div className="wrap">
        <SectionHead num="§ 07 / Foto-arxiv" title={<>Sukutdagi <em>hujjatlar</em></>} dark />
      </div>

      <div className="wrap">
        <div className="gallery-grid fade-up">
          <div className="g-item g-1">
            <div className="ph" />
            <div className="g-caption"><span className="c-year">1937 · Arxiv</span>Qatagʻon qurbonlari xotirasi</div>
          </div>
          <div className="g-item g-2"><div className="ph"/></div>
          <div className="g-item g-3"><div className="ph"/></div>
          <div className="g-item g-4"><div className="ph"/></div>
          <div className="g-item g-5"><div className="ph"/></div>
          <div className="g-item g-6"><div className="ph"/></div>
        </div>
      </div>
    </section>
  )
}

export default Gallery

// Footer placeholder - original HTML footer styles exist in CSS
import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <div className="brand-mark">Q</div>
              <div>
                <div className="t1">Qatagʻon qurbonlari xotirasi muzeyi</div>
                <div className="t2">Andijon davlat universiteti · 2018</div>
              </div>
            </div>
            <p>Zahiriddin Muhammad Bobur nomidagi Andijon davlat universiteti tarkibidagi ilmiy-maʼrifiy muzey. Maqsad — mustabid tuzum davrida adolatsizlik qurboni boʻlgan yurtdoshlarimiz nomi va merosini abadiylashtirishdir.</p>
          </div>

          <div>
            <h5>Mazmun</h5>
            <ul>
              <li><a href="#muzey">Muzey haqida</a></li>
              <li><a href="#zallar">Ekspozitsiya zallari</a></li>
              <li><a href="#taqdirlar">Taqdirlar</a></li>
              <li><a href="#kitob">Xotira kitobi</a></li>
              <li><a href="#rahbar">Rahbariyat</a></li>
            </ul>
          </div>

          <div>
            <h5>Foydali havolalar</h5>
            <ul>
              <li><a href="https://adu.uz">adu.uz — ADU rasmiy sayti</a></li>
              <li><a href="#">muzey-xotira.uz — Davlat muzeyi</a></li>
              <li><a href="#">Taqdirlar — hayotlar roʻyxati</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <div className="mono">© 2026 · Andijon davlat universiteti · Barcha huquqlar himoyalangan</div>
          <div>IN MEMORIAM · 1865 — 1991</div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
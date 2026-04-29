import React, { useState } from 'react'

const TopBar: React.FC = () => {
	const [activeLang, setActiveLang] = useState<string>('OʻZ')
	const langs = ['OʻZ', 'РУ', 'EN']

	return (
		<div className="topbar">
			<div className="topbar-inner">
				<div>
					<span className="mono">ANDIJON · OʻZBEKISTON</span>
					<span className="sep">◆</span>
					<span>31-avgust — Qatagʻon qurbonlarini yod etish kuni</span>
				</div>

				<div className="lang">
					{langs.map((lang) => (
						<span
							key={lang}
							onClick={() => setActiveLang(lang)}
							className={activeLang === lang ? 'active' : ''}
							style={{ cursor: 'pointer' }}
						>
							{lang}
						</span>
					))}
				</div>
			</div>
		</div>
	)
}

export default TopBar


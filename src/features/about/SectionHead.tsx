import React from 'react'

interface SectionHeadProps {
  num: string
  title: React.ReactNode
  dark?: boolean
}

const SectionHead: React.FC<SectionHeadProps> = ({ num, title, dark = false }) => {
  return (
    <div
      className="grid gap-10 items-baseline mb-14"
      style={{
        gridTemplateColumns: '180px 1fr',
        borderTop: `1px solid ${dark ? 'rgba(241,235,221,.25)' : 'rgba(20,18,16,.25)'}`,
        paddingTop: '28px',
      }}
    >
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '12px',
          letterSpacing: '.18em',
          color: dark ? 'var(--gold)' : 'var(--oxblood)',
          textTransform: 'uppercase',
        }}
      >
        {num}
      </div>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(36px,5vw,64px)',
          lineHeight: '1.02',
          fontWeight: 500,
          letterSpacing: '-.015em',
          color: dark ? 'var(--paper)' : 'var(--ink)',
        }}
      >
        {title}
      </h2>
    </div>
  )
}

export default SectionHead
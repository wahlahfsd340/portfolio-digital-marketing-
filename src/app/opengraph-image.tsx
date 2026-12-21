import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Wasif Wahlah — Digital Marketing Expert Portfolio'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#07101f',
          padding: 72,
          color: '#f4f7fb',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: '#4f8cff' }} />
          <div style={{ fontSize: 24, letterSpacing: 4, fontWeight: 700 }}>WASIF WAHLAH · PORTFOLIO</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 88, lineHeight: 1, letterSpacing: -5, fontWeight: 800 }}>
          <span>DIGITAL MARKETING</span>
          <span style={{ color: '#4f8cff' }}>BUILT TO PERFORM.</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#94a3b8' }}>
          <span>SEO · Paid Media · Conversion Growth</span>
          <span>wasifwahlah@gmail.com</span>
        </div>
      </div>
    ),
    size,
  )
}

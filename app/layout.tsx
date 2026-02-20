import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Question Bank',
  description: 'Interview & knowledge question management for .NET, React, SQL Server & more',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        <nav style={{
          borderBottom: '1px solid var(--border)',
          padding: '0.875rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          background: 'rgba(13,15,18,0.8)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 28, height: 28,
              background: 'var(--accent)',
              borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 800, color: 'white',
            }}>QB</div>
            <span style={{ fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              Question Bank
            </span>
          </a>
          <div style={{ height: 20, width: 1, background: 'var(--border)' }} />
          <a href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 }}>
            All Questions
          </a>
          <a href="/questions/new" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 }}>
            Add Question
          </a>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}

import content from '../content.json'

type Activity = { title: string; desc: string }
type ContactInfo = { email: string; phone: string; address: string }

interface Content {
  orgName: string
  tagline: string
  mission: string
  activities: Activity[]
  members: string
  founded: string
  contact: ContactInfo
}

const data = content as unknown as Content

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Nav */}
      <nav
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="w-full py-4 px-6 flex items-center justify-between"
      >
        <span className="text-white text-xl font-bold tracking-tight">
          {data.orgName}
        </span>
        <div className="flex gap-6 text-sm text-white opacity-90">
          <a href="#activities" className="hover:opacity-70 transition-opacity">사업 안내</a>
          <a href="#about" className="hover:opacity-70 transition-opacity">단체 정보</a>
          <a href="#contact" className="hover:opacity-70 transition-opacity">연락처</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="w-full py-24 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            {data.orgName}
          </h1>
          {data.tagline && (
            <p
              style={{ color: 'var(--color-accent)' }}
              className="text-2xl font-semibold mb-6"
            >
              {data.tagline}
            </p>
          )}
          {data.mission && (
            <p className="text-white text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
              {data.mission}
            </p>
          )}
          <a
            href="#contact"
            style={{ backgroundColor: 'var(--color-accent)', color: '#1a1a1a' }}
            className="inline-block mt-10 px-8 py-3 rounded-full font-bold text-base shadow hover:opacity-90 transition-opacity"
          >
            문의하기
          </a>
        </div>
      </section>

      {/* Activities */}
      <section id="activities" className="w-full py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-3xl font-bold text-center mb-12"
          >
            주요 사업
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.activities.map((act, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm p-8 flex flex-col gap-3 border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div
                  style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-accent)' }}
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-2"
                >
                  {i + 1}
                </div>
                <h3
                  style={{ color: 'var(--color-primary)' }}
                  className="text-xl font-bold"
                >
                  {act.title}
                </h3>
                {act.desc && (
                  <p className="text-gray-600 text-sm leading-relaxed">{act.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / 단체 정보 */}
      <section id="about" className="w-full py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2
            style={{ color: 'var(--color-primary)' }}
            className="text-3xl font-bold text-center mb-12"
          >
            단체 정보
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {data.founded && (
              <div
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                className="flex flex-col items-center border-2 rounded-2xl px-10 py-6 min-w-[160px]"
              >
                <span className="text-sm font-medium opacity-70 mb-1">설립 연도</span>
                <span className="text-2xl font-bold">{data.founded}</span>
              </div>
            )}
            {data.members && (
              <div
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                className="flex flex-col items-center border-2 rounded-2xl px-10 py-6 min-w-[160px]"
              >
                <span className="text-sm font-medium opacity-70 mb-1">회원 수</span>
                <span className="text-2xl font-bold">{data.members}</span>
              </div>
            )}
            {data.contact.address && (
              <div
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                className="flex flex-col items-center border-2 rounded-2xl px-10 py-6 min-w-[160px]"
              >
                <span className="text-sm font-medium opacity-70 mb-1">소재지</span>
                <span className="text-2xl font-bold">{data.contact.address}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{ backgroundColor: 'var(--color-primary)' }}
        className="w-full py-20 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            style={{ color: 'var(--color-accent)' }}
            className="text-3xl font-bold mb-8"
          >
            연락처
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-6 text-white text-lg">
            {data.contact.email && (
              <a
                href={`mailto:${data.contact.email}`}
                className="hover:opacity-80 transition-opacity"
              >
                이메일: {data.contact.email}
              </a>
            )}
            {data.contact.phone && (
              <span>전화: {data.contact.phone}</span>
            )}
            {data.contact.address && (
              <span>주소: {data.contact.address}</span>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 px-4 bg-gray-900 text-center text-gray-400 text-sm">
        <p>
          &copy; {new Date().getFullYear()} {data.orgName}. All rights reserved.
        </p>
        <p className="mt-1 opacity-60">
          Powered by{' '}
          <a
            href="https://smartact.kr"
            className="underline hover:opacity-80"
            target="_blank"
            rel="noopener noreferrer"
          >
            스마택트
          </a>
        </p>
      </footer>
    </div>
  )
}

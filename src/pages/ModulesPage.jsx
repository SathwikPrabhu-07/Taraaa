import ModuleCard from '../components/ModuleCard'
import { useLanguage } from '../hooks/useLanguage'
import { uiTranslations } from '../data/uiTranslations'

export default function ModulesPage() {
  const { language } = useLanguage()
  const t = uiTranslations[language] || uiTranslations.en

  const MODULES = [
    { id: 'upi-basics',       icon: '💳', title: t.mod_upi_title,     description: t.mod_upi_desc,     color: 'rgba(222,49,99,0.08)' },
    { id: 'digital-safety',   icon: '🔐', title: t.mod_safety_title,  description: t.mod_safety_desc,  color: 'rgba(246,166,178,0.15)' },
    { id: 'online-selling',   icon: '🛒', title: t.mod_selling_title, description: t.mod_selling_desc, color: 'rgba(13,27,42,0.05)' },
    { id: 'business-finance', icon: '📊', title: t.mod_finance_title, description: t.mod_finance_desc, color: 'rgba(222,49,99,0.05)' },
  ]

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-6"
      style={{
        background: `
          radial-gradient(ellipse 60% 50% at 80% 20%, rgba(222,49,99,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 50% 60% at 10% 80%, rgba(246,166,178,0.08) 0%, transparent 55%),
          var(--color-bg)
        `,
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 anim-1">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(222,49,99,0.08)',
              color: 'var(--color-primary)',
              fontFamily: "'Manrope', sans-serif",
            }}
          >
            {t.learningModules}
          </div>
          <h1
            className="text-3xl md:text-4xl mb-3"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, color: 'var(--color-navy)' }}
          >
            {t.whatToLearn}
          </h1>
          <p
            className="text-base max-w-lg"
            style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}
          >
            {t.modulesDesc}
          </p>
        </div>

        {/* Module grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MODULES.map((mod, i) => (
            <ModuleCard
              key={mod.id}
              icon={mod.icon}
              title={mod.title}
              description={mod.description}
              color={mod.color}
              delay={0.1 + i * 0.12}
              lessonId={mod.id}
            />
          ))}
        </div>

        {/* Bottom note */}
        <div
          className="mt-14 p-6 rounded-2xl text-center"
          style={{
            background: 'rgba(222,49,99,0.05)',
            border: '1px solid rgba(222,49,99,0.12)',
          }}
        >
          <p
            className="text-sm"
            style={{ color: 'var(--color-muted)', fontFamily: "'Manrope', sans-serif" }}
            dangerouslySetInnerHTML={{ __html: t.moduleTip }}
          />
        </div>
      </div>
    </div>
  )
}

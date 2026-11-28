import SectionKicker from '@/components/ui/SectionKicker'

const services = [
  ['Weddings', 'Full-day coverage, intimate ceremonies and the in-between moments.'],
  ['Pre-Weddings', 'Cinematic sessions built around your story, not a template.'],
  ['Portraits', 'Editorial portraits with a relaxed, natural direction.'],
  ['Films', 'Short wedding and pre-wedding films designed to feel like you.'],
] as const

export default function Services() {
  return (
    <section className="services section-dark">
      <div className="services-head">
        <div>
          <SectionKicker>05 / SERVICES</SectionKicker>
          <h2>Choose the<br /><em>story.</em></h2>
        </div>
        <p>
          Every celebration is different. Tell us what you&apos;re planning and we&apos;ll
          shape the coverage around it.
        </p>
      </div>

      <div className="service-list">
        {services.map(([title, description], index) => (
          <div key={title}>
            <span>0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <a href="#contact">ENQUIRE ↗</a>
          </div>
        ))}
      </div>
    </section>
  )
}
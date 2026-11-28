import SectionKicker from '@/components/ui/SectionKicker'

export default function PreWedding() {
  return (
    <section className="pre section-dark">
      <div className="pre-copy">
        <SectionKicker>05 / BEFORE THE VOWS</SectionKicker>
        <h2>Before<br/>the <em>vows.</em></h2>
        <p>Pre-wedding stories and photographs made to feel like you.</p>
      </div>
      <div className="pre-gallery">
        <img src="/media/couple-2.jpg" alt="Couple during a pre-wedding portrait session"/>
        <img src="/media/editorial-8.jpg" alt="Editorial pre-wedding portrait"/>
      </div>
    </section>
  )
}
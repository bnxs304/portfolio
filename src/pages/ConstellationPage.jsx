import Constellation from '../components/Constellation.jsx'
import PageIntro from '../components/PageIntro.jsx'

export default function ConstellationPage() {
  return (
    <section className="section page">
      <PageIntro
        eyebrow="Constellation"
        title="A map of the work, the tools, and the ideas behind them."
        lede="Projects sit in the inner ring. Technologies sit outside. Concepts sit below the map. Select any point to see the connections."
        status="Map"
      />
      <Constellation />
    </section>
  )
}

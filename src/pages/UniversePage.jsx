import UniverseScene from '../components/UniverseScene.jsx'
import PageIntro from '../components/PageIntro.jsx'
import { profile } from '../data/site.js'

export default function UniversePage() {
  return (
    <section className="section page universe-page">
      <PageIntro
        eyebrow="Universe"
        title="Pick a planet."
        lede={`${profile.name} at the centre. Live work sits on the inner orbits. Site paths sit outside.`}
        status="Explore"
      />
      <UniverseScene />
    </section>
  )
}

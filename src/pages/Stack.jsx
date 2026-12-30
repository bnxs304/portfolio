import PageIntro from '../components/PageIntro.jsx'
import StackGame from '../components/StackGame.jsx'

export default function Stack() {
  return (
    <section className="section page stack-page">
      <PageIntro
        eyebrow="Stack"
        title="Stack the tech."
        lede="Technical Skills and Tools. Build a tower and don't let it fall."
        status="Game"
      />
      <StackGame />
    </section>
  )
}

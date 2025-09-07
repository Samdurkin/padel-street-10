import { Hero } from '../components/Hero'
import { USPBand } from '../components/USPBand'
import { Section } from '../components/Section'
import { Carousel } from '../components/Carousel'
import { PricingTiles } from '../components/PricingTiles'
import { Partners } from '../components/Partners'

export default function Home(){
  return (
    <>
      <Hero />
      <USPBand />

      <Section title="Play, learn, hang">
        <Carousel />
      </Section>

      <Section title="Pricing at a glance">
        <PricingTiles />
      </Section>

      <Section title="Partners">
        <Partners />
      </Section>
    </>
  )
}
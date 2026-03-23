
import Hero from "@/components/Hero"
import PopularDestinations from "@/components/PopularDestinations"
import Packages from "@/components/Packages"
import Stats from "@/components/Stats"
import Testimonials from "@/components/Testimonials"
import ScrollProgress from "@/components/ScrollProgress"
import BackToTop from "@/components/BackToTop"

export default function Home(){
  return (
    <>
      <ScrollProgress />
      <BackToTop />
      <Hero />
      <Stats />
      <Packages />
      <PopularDestinations />
      <Testimonials />
    </>
  )
}
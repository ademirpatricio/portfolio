import Cta from '../components/layout/Cta'
import Instagram from '../components/ui/Instagram'

import AboutHero from '../components/blocs/about/AboutHero'
import AboutTrajetory from '../components/blocs/about/AboutTrajetory'
import AboutManifest from '../components/blocs/about/AboutManifest'
import AboutValues from '../components/blocs/about/AboutValues'
import AboutExperience from '../components/blocs/about/AboutExperience'

function About() {
  return (
    <>
    
    <main>
      <AboutHero />
      <AboutTrajetory />
      <AboutManifest />
      <AboutValues />
      <AboutExperience />
      <Instagram />
      <Cta />
    </main>

    </>
  )
}

export default About

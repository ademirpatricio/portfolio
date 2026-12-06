import Cta from '../components/layout/Cta'
import Instagram from '../components/ui/Instagram'

import AboutHero from '../components/blocs/about/AboutHero'
import AboutTrajetory from '../components/blocs/about/AboutTrajetory'
import AboutManifest from '../components/blocs/about/AboutManifest'
import AboutValues from '../components/blocs/about/AboutValues'
import AboutExperience from '../components/blocs/about/AboutExperience'
import AboutEducation from '../components/blocs/about/AboutEducation'

function About() {
  return (
    <>
    
    <main>
      <AboutHero />
      <AboutTrajetory />
      <AboutManifest />
      <AboutValues />
      <AboutExperience />
      <AboutEducation />
      <Instagram />
      <Cta />
    </main>

    </>
  )
}

export default About

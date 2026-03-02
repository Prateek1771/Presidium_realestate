import { motion } from 'framer-motion'
import HeroSection from '../components/home/HeroSection'
import SearchBar from '../components/home/SearchBar'
import RecommendedProperties from '../components/home/RecommendedProperties'
import CityCards from '../components/home/CityCards'
import PropertyCategories from '../components/home/PropertyCategories'
import HighDemandProperties from '../components/home/HighDemandProperties'
import MarketInsights from '../components/home/MarketInsights'
import DealerProfiles from '../components/home/DealerProfiles'
import DownloadAppCTA from '../components/home/DownloadAppCTA'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

function AnimatedSection({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <SearchBar />
      <div className="space-y-16 md:space-y-24 mt-12 md:mt-16">
        <AnimatedSection><RecommendedProperties /></AnimatedSection>
        <AnimatedSection><CityCards /></AnimatedSection>
        <AnimatedSection><PropertyCategories /></AnimatedSection>
        <AnimatedSection><HighDemandProperties /></AnimatedSection>
        <AnimatedSection><MarketInsights /></AnimatedSection>
        <AnimatedSection><DealerProfiles /></AnimatedSection>
        <AnimatedSection><DownloadAppCTA /></AnimatedSection>
      </div>
    </div>
  )
}

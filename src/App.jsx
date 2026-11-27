import { useState } from 'react'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { TrustAndClients } from '@/components/sections/TrustAndClients'
import { ServicesCatalog } from '@/components/sections/ServicesCatalog'
import { BeforeAfterGallery } from '@/components/sections/BeforeAfterGallery'
import { BenefitsAndSteps } from '@/components/sections/BenefitsAndSteps'
import { Promotions } from '@/components/sections/Promotions'
import { Testimonials } from '@/components/sections/Testimonials'
import { InstagramGallery } from '@/components/sections/InstagramGallery'
import { FaqSection } from '@/components/sections/FaqSection'
import { QuoteSection } from '@/components/sections/QuoteSection'
import { Footer } from '@/components/sections/Footer'
import { WaveDivider } from '@/components/WaveDivider'

export default function App() {
    const [selectedServiceForQuote, setSelectedServiceForQuote] = useState('Lavado de Colchones')

    const handleRequestQuote = (serviceName) => {
        setSelectedServiceForQuote(serviceName)
        const quoteEl = document.getElementById('cotizar')
        quoteEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <div className="min-h-screen bg-white text-[#323D4A]">
            <Navbar />
            <main>
                <Hero />
                <TrustAndClients />
                <WaveDivider from="#FFFFFF" to="#F4F9FB" variant={0} foamColor="#32C3DC" />
                <ServicesCatalog onRequestQuote={handleRequestQuote} />
                <WaveDivider from="#F4F9FB" to="#FFFFFF" variant={1} foamColor="#FF2776" />
                <BeforeAfterGallery />
                <WaveDivider from="#FFFFFF" to="#F4F9FB" variant={2} foamColor="#32C3DC" />
                <BenefitsAndSteps />
                <WaveDivider from="#F4F9FB" to="#FFFFFF" variant={0} foamColor="#FF2776" />
                <Promotions />
                <WaveDivider from="#FFFFFF" to="#EAF8FB" variant={1} foamColor="#32C3DC" />
                <Testimonials />
                <WaveDivider from="#EAF8FB" to="#FFFFFF" variant={2} foamColor="#32C3DC" />
                <InstagramGallery />
                <WaveDivider from="#FFFFFF" to="#F4F9FB" variant={0} foamColor="#FF2776" />
                <FaqSection />
                <WaveDivider from="#F4F9FB" to="#FFFFFF" variant={1} foamColor="#32C3DC" />
                <QuoteSection preselectedService={selectedServiceForQuote} />
                <WaveDivider from="#FFFFFF" to="#323D4A" variant={2} foamColor="#32C3DC" />
            </main>
            <Footer />
        </div>
    )
}

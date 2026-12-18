import { useState } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { PopularChartersSection } from '../components/sections/PopularChartersSection';
import { FeaturedSpeciesSection } from '../components/sections/FeaturedSpeciesSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ExperienceBannerSection } from '../components/sections/ExperienceBannerSection';
import { RealStoriesSection } from '../components/sections/RealStoriesSection';
import { BoatRentalSection } from '../components/sections/BoatRentalSection';
import { DestinationsSection } from '../components/sections/DestinationsSection';
import { BookingSection } from '../components/sections/BookingSection';
import { WaveDivider } from '../components/WaveDivider';

export function HomePage() {
  const [bookingPrefill, setBookingPrefill] = useState(null);

  const handleSelectBoat = (boat) => {
    setBookingPrefill({
      serviceType: 'rental',
      packageOrBoat: boat.name,
    });
  };

  return (
    <main>
      <HeroSection />
      <PopularChartersSection />
      <WaveDivider fill="#D7E9F5" bg="#F7F9FB" />
      <FeaturedSpeciesSection />
      <WaveDivider fill="#F7F9FB" bg="#D7E9F5" />
      <AboutSection />
      <ExperienceBannerSection />
      <RealStoriesSection />
      <WaveDivider fill="#FFFFFF" bg="#F7F9FB" />
      <BoatRentalSection onSelectBoat={handleSelectBoat} />
      <WaveDivider fill="#F7F9FB" bg="#FFFFFF" />
      <DestinationsSection />
      <WaveDivider fill="#FFFFFF" bg="#F7F9FB" />
      <BookingSection prefill={bookingPrefill} />
    </main>
  );
}

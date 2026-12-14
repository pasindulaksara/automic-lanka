
import { usePageTitle } from '@/lib/usePageTitle';
import Hero from '@/features/home/components/Hero';
import BrandFleet from '@/features/home/components/BrandFleet';
import InsideMachine from '@/features/home/components/InsideMachine';
import PartsUniverse from '@/features/home/components/PartsUniverse';
import EndStory from '@/features/home/components/EndStory';
import TrustSection from '@/features/home/components/TrustSection';
import PartnerTeaser from '@/features/home/components/PartnerTeaser';

export default function Home(){usePageTitle('European Automotive Spare Parts');return <main><Hero/><BrandFleet/><InsideMachine/><PartsUniverse/><EndStory/><TrustSection/><PartnerTeaser/></main>}

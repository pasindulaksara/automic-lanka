import { useState } from 'react';
import { usePageTitle } from '@/lib/usePageTitle';
import Hero from '@/features/home/components/Hero';
import BrandFleet from '@/features/home/components/BrandFleet';
import InsideMachine from '@/features/home/components/InsideMachine';
import PartsUniverse from '@/features/home/components/PartsUniverse';
import EndStory from '@/features/home/components/EndStory';
import TrustSection from '@/features/home/components/TrustSection';
import PartnerTeaser from '@/features/home/components/PartnerTeaser';

export default function HomePage(){
 usePageTitle('European Automotive Spare Parts');
 const [selectedMake,setSelectedMake]=useState('Mercedes-Benz');
 return <main><Hero/><BrandFleet selectedMake={selectedMake} onMakeSelect={setSelectedMake}/><InsideMachine/><PartsUniverse selectedMake={selectedMake}/><EndStory/><TrustSection/><PartnerTeaser/></main>;
}

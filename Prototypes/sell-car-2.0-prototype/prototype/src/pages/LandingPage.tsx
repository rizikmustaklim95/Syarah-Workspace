import { useSearchParams } from 'react-router-dom';
import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import SocialProof from '../components/landing/SocialProof';
import BenefitsComparison from '../components/landing/BenefitsComparison';
import FAQ from '../components/landing/FAQ';
import BrandSelector from '../components/landing/BrandSelector';
import './LandingPage.css';

export default function LandingPage() {
  const [params] = useSearchParams();
  const intent = params.get('intent') || undefined;
  const targetCarId = params.get('target_car_id') || undefined;

  return (
    <div className="landing-page">
      <Hero intent={intent} targetCarId={targetCarId} />
      <HowItWorks intent={intent} />
      <SocialProof />
      <BenefitsComparison />
      <FAQ />
      <BrandSelector />
    </div>
  );
}

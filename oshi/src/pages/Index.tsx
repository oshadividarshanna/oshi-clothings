import { Layout } from '@/components/layout';
import {
  HeroSection,
  CollectionsSection,
  FeaturedProducts,
  NewArrivals,
  FeaturesSection,
  PromoSection,
} from '@/components/home';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <CollectionsSection />
      <FeaturedProducts />
      <NewArrivals />
      <PromoSection />
    </Layout>
  );
};

export default Index;

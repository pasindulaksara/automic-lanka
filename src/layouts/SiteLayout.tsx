import { Outlet } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/motion/ScrollToTop';
import MotionInit from '@/components/motion/MotionInit';

export default function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <MotionInit />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

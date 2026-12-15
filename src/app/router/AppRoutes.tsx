import { Route, Routes } from 'react-router';
import SiteLayout from '@/layouts/SiteLayout';
import NotFoundPage from '@/pages/NotFoundPage';
import HomePage from '@/features/home/pages/HomePage';
import AboutPage from '@/features/about/pages/AboutPage';
import ProductsPage from '@/features/products/pages/ProductsPage';
import CategoryDetailPage from '@/features/products/pages/CategoryDetailPage';
import ProductDetailPage from '@/features/products/pages/ProductDetailPage';
import PartnersPage from '@/features/partners/pages/PartnersPage';
import PartnerDetailPage from '@/features/partners/pages/PartnerDetailPage';
import ImportsPage from '@/features/imports/pages/ImportsPage';
import ContactPage from '@/features/contact/pages/ContactPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:slug" element={<CategoryDetailPage />} />
        <Route path="products/:slug/:productId" element={<ProductDetailPage />} />
        <Route path="partners" element={<PartnersPage />} />
        <Route path="partners/:slug" element={<PartnerDetailPage />} />
        <Route path="imports" element={<ImportsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

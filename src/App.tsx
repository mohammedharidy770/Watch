/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QualityProvider } from './context/QualityContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollManager, ScrollProgressBar } from './components/ScrollProgressBar';
import { HomePage } from './pages/HomePage';
import { MovementPage } from './pages/projects/MovementPage';
import { TourbillonPage } from './pages/projects/TourbillonPage';
import { ChronographPage } from './pages/projects/ChronographPage';
import { SkeletonPage } from './pages/projects/SkeletonPage';
import { CraftsmanshipPage } from './pages/projects/CraftsmanshipPage';

export default function App() {
  return (
    <QualityProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollManager />
        <ScrollProgressBar />
        <div className="min-h-screen bg-[#08090A] text-[#E9E4D9] flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movement" element={<MovementPage />} />
              <Route path="/tourbillon" element={<TourbillonPage />} />
              <Route path="/chronograph" element={<ChronographPage />} />
              <Route path="/skeleton" element={<SkeletonPage />} />
              <Route path="/craftsmanship" element={<CraftsmanshipPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </QualityProvider>
  );
}

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HomePage } from './components/HomePage';
import { GuestLecturesPage } from './components/GuestLecturesPage';
import { ContactPage } from './components/ContactPage';
import { NoticePage } from './components/NoticePage';
import { FeeStructurePage } from './components/FeeStructurePage';
import { AboutUsPage } from './components/AboutUsPage';
import { FeedbackPage } from './components/FeedbackPage';
import { RulesAndRegulationsPage } from './components/RulesAndRegulationsPage';
import { GalleryPage } from './components/GalleryPage';
import { FacultyPage } from './components/FacultyPage';
import { CareerPage } from './components/CareerPage';
import {EventPage} from './components/EventPage';
import {FacilitiesPage} from './components/FacilitiesPage';
import { AdmissionPolicyPage } from './components/AdmissionPolicyPage';
import {ElectricianPage} from './components/ElectricianPage'; 
import {FitterPage} from './components/FitterPage'; 
import {SewingPage} from './components/SewingPage';
import { PlacementsPage } from './components/PlacementsPage';
import { RACPage } from './components/RACPage';
import { COPAPage } from './components/COPAPage';
import { DieselMechanicPage } from './components/DieselMechanicPage';
import { TradesPage } from './components/TradesPage';

const StudioPage = lazy(() => import('./components/StudioPage'));

function getRoutePath(): string {
  if (typeof window === 'undefined') return '/';
  const pathname = window.location.pathname.replace(/\/$/, '') || '/';
  if (pathname === '/studio' || pathname.startsWith('/studio/')) {
    return '/studio';
  }
  if (
    pathname === '/rules' ||
    pathname === '/rules-and-regulations' ||
    pathname === '/rules-regulations' ||
    pathname === '/code-of-conduct' ||
    pathname === '/policy'
  ) {
    return '/rules-and-regulations';
  }
  if (pathname === '/feedback' || pathname === '/feedbacks' || pathname === '/infrastructure') return '/feedback';
  if (pathname === '/about' || pathname === '/about-us') return '/about';
  if (pathname === '/guest-lectures') return '/guest-lectures';
  if (pathname === '/contact') return '/contact';
  if (pathname === '/notice') return '/notice';
  if (pathname === '/events') return '/events';
  if (pathname === '/facilities') return '/facilities';
  if (pathname === '/fee-structure' || pathname === '/fees-structure') return '/fee-structure';
  if (pathname === '/gallery') return '/gallery';
  if (pathname === '/faculty' || pathname === '/faculties') return '/faculty';
  if (pathname === '/career' || pathname === '/careers') return '/career';
  if (pathname === '/electrician') return '/electrician';
  if (pathname === '/fitter') return '/fitter';
  if (pathname === '/sewing') return '/sewing';
  if (pathname === '/placements' || pathname === '/placement') return '/placements';
  if (pathname === '/trades' || pathname === '/trade') return '/trades';
  if (
    window.location.hash.startsWith('#/rules') ||
    window.location.hash.startsWith('#/rules-and-regulations') ||
    window.location.hash.startsWith('#/code-of-conduct') ||
    window.location.hash.startsWith('#/policy') ||
    window.location.hash === '#rules' ||
    window.location.hash === '#rules-and-regulations' ||
    window.location.hash === '#code-of-conduct' ||
    window.location.hash === '#policy'
  ) {
    return '/rules-and-regulations';
  }
  if (
    window.location.hash.startsWith('#/feedback') ||
    window.location.hash.startsWith('#/feedbacks') ||
    window.location.hash === '#feedback' ||
    window.location.hash === '#feedbacks' ||
    window.location.hash.startsWith('#/infrastructure') ||
    window.location.hash === '#infrastructure-page'
  ) {
    return '/feedback';
  }
  if (
    window.location.hash.startsWith('#/about') ||
    window.location.hash.startsWith('#/about-us') ||
    window.location.hash === '#about-page'
  ) {
    return '/about';
  }
  if (window.location.hash.startsWith('#/guest-lectures') || window.location.hash.startsWith('#guest-lectures')) {
    return '/guest-lectures';
  }
  if (window.location.hash.startsWith('#/contact') || window.location.hash === '#contact-page') {
    return '/contact';
  }
  if (window.location.hash.startsWith('#/notice') || window.location.hash === '#notice-page') {
    return '/notice';
  }
  if (
    window.location.hash.startsWith('#/fee-structure') ||
    window.location.hash.startsWith('#/fees-structure') ||
    window.location.hash === '#fee-structure' ||
    window.location.hash === '#fees-structure'
  ) {
    return '/fee-structure';
  }
  if (
    window.location.hash.startsWith('#/gallery') ||
    window.location.hash === '#gallery-page'
  ) {
    return '/gallery';
  }
  if (
    window.location.hash.startsWith('#/faculty') ||
    window.location.hash.startsWith('#/faculties') ||
    window.location.hash === '#faculty-page' ||
    window.location.hash === '#faculties-page'
  ) {
    return '/faculty';
  }
  if (
    window.location.hash.startsWith('#/career') ||
    window.location.hash.startsWith('#/careers') ||
    window.location.hash === '#career-page' ||
    window.location.hash === '#careers-page'
  ) {
    return '/career';
  }
  if (
    window.location.hash.startsWith('#/placements') ||
    window.location.hash.startsWith('#/placement') ||
    window.location.hash === '#placements-page'
  ) {
    return '/placements';
  }
  if (
    window.location.hash.startsWith('#/trades') ||
    window.location.hash === '#trades-page'
  ) {
    return '/trades';
  }
  if (
    window.location.hash.startsWith('#/studio') ||
    window.location.hash === '#studio'
  ) {
    return '/studio';
  }
  return pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getRoutePath);

  useEffect(() => {
    const handleRouteChange = () => {
      setCurrentPath(getRoutePath());
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('applet-navigate', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('applet-navigate', handleRouteChange);
    };
  }, []);

  if (currentPath === '/studio') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#F4F5F7] text-[#1F2A3C] text-sm font-medium">
            Loading Sanity Studio...
          </div>
        }
      >
        <StudioPage />
      </Suspense>
    );
  }

  if (
    currentPath === '/rules' ||
    currentPath === '/rules-and-regulations' ||
    currentPath === '/rules-regulations' ||
    currentPath === '/code-of-conduct' ||
    currentPath === '/policy'
  ) {
    return <RulesAndRegulationsPage />;
  }

  if (currentPath === '/feedback' || currentPath === '/feedbacks' || currentPath === '/infrastructure') {
    return <FeedbackPage />;
  }

  if (currentPath === '/about' || currentPath === '/about-us') {
    return <AboutUsPage />;
  }
   if (currentPath === '/electrician') {
    return <ElectricianPage />;
  }
  
   if (currentPath === '/copa') {
    return <COPAPage />;
  }
  
   if (currentPath === '/diesel-mechanic') {
    return <DieselMechanicPage />;
  }
  
   if (currentPath === '/rac') {
    return <RACPage />;
  }
  
    if (currentPath === '/fitter') {
    return <FitterPage />;
  }
  
     if (currentPath === '/sewing') {
    return <SewingPage />;
  }

  if (currentPath === '/guest-lectures') {
    return <GuestLecturesPage />;
  }

  if (currentPath === '/contact') {
    return <ContactPage />;
  }

  if (currentPath === '/notice') {
    return <NoticePage />;
  }
  
  if(currentPath === '/faculty') {
    return <HomePage/>;
  }

  if (currentPath === '/fee-structure' || currentPath === '/fees-structure') {
    return <FeeStructurePage />;
  }

  if (currentPath === '/gallery' || currentPath === '/Gallery') {
    return <GalleryPage />;
  }
  
  if (currentPath === '/events') {
    return <EventPage />;
  }

  if (currentPath === '/facilities') {
    return <FacilitiesPage />;
  }

  if (currentPath === '/faculty' || currentPath === '/faculties') {
    return <FacultyPage />;
  }

  if (currentPath === '/career' || currentPath === '/careers') {
    return <CareerPage />;
  }
  
  if(currentPath === '/admission-policy') {

  return <AdmissionPolicyPage />;
  }

  if (currentPath === '/placements' || currentPath === '/placement') {
    return <PlacementsPage />;
  }
  if (currentPath === '/trades') {
    return <TradesPage />;
  }
  return <HomePage />;
}



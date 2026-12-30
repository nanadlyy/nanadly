import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

/* Route-level code splitting keeps the first paint light. */
const About = lazy(() => import('./pages/About'))
const ContentCreator = lazy(() => import('./pages/ContentCreator'))
const CreativeDirector = lazy(() => import('./pages/CreativeDirector'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const AdditionalExperience = lazy(() => import('./pages/AdditionalExperience'))
const GraphicDesign = lazy(() => import('./pages/GraphicDesign'))
const ContentProducer = lazy(() => import('./pages/ContentProducer'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="grid min-h-[70svh] place-items-center" role="status" aria-live="polite">
      <span className="eyebrow text-cherry">Loading…</span>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="about"
          element={
            <Suspense fallback={<RouteFallback />}>
              <About />
            </Suspense>
          }
        />
        <Route
          path="content-creator"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ContentCreator />
            </Suspense>
          }
        />
        <Route
          path="creative-director"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CreativeDirector />
            </Suspense>
          }
        />
        <Route
          path="creative-director/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <CaseStudy />
            </Suspense>
          }
        />
        <Route
          path="additional-experience"
          element={
            <Suspense fallback={<RouteFallback />}>
              <AdditionalExperience />
            </Suspense>
          }
        />
        <Route
          path="additional-experience/graphic-design"
          element={
            <Suspense fallback={<RouteFallback />}>
              <GraphicDesign />
            </Suspense>
          }
        />
        <Route
          path="additional-experience/content-producer"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ContentProducer />
            </Suspense>
          }
        />
        <Route
          path="contact"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Contact />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  )
}

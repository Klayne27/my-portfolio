import { domMin, LazyMotion } from 'framer-motion'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import PageError from './components/layout/PageError.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// Stories load separately. The router waits for one before it leaves the old page,
// so the fade and the focus move still work.
const loadPage = (load) => () =>
  load().then(
    (page) => ({ Component: page.default }),
    () => ({ Component: PageError }),
  )

const router = createBrowserRouter([
  {
    element: <Layout />,
    // When a separately loaded page is opened directly, nothing shows until it is ready.
    // Otherwise the saved scroll position would be used before the page is tall enough.
    hydrateFallbackElement: <></>,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work/klayne', lazy: loadPage(() => import('./pages/KlaynePage.jsx')) },
      { path: '/work/b2b-billiards', lazy: loadPage(() => import('./pages/B2BPage.jsx')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  // `strict` stops the full `motion` component from being used, which would load every feature.
  return (
    <LazyMotion features={domMin} strict>
      <RouterProvider router={router} />
    </LazyMotion>
  )
}

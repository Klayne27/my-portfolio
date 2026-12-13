import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import B2BPage from './pages/B2BPage.jsx'
import HomePage from './pages/HomePage.jsx'
import KlaynePage from './pages/KlaynePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work/klayne', element: <KlaynePage /> },
      { path: '/work/b2b-billiards', element: <B2BPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}

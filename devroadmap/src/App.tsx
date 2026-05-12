import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Roadmap from '@/pages/Roadmap';
import '@/styles/global.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: ':roadmapId', element: <Roadmap /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

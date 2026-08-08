import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import {
  RootLayout,
  HomePage,
  AboutPage,
  BlogPage,
  SupportPage,
  PageNotFound,
  ErrorPage,
} from '@/pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'blog',
        element: <BlogPage />,
      },
      {
        path: 'support',
        element: <SupportPage />,
      },
      {
        path: '*',
        element: <PageNotFound />,
      },
    ],
  },
]);

export default function AllRoutes() {
  return <RouterProvider router={router} />;
}

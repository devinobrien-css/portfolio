import { useEffect } from 'react';
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useLocation,
} from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Landing } from '../../pages/Landing/Landing';
import { Projects } from '../../pages/Projects/Projects';
import { Skills } from '../../pages/Skills/Skills';
import { NotFound } from '../../pages/NotFound/NotFound';

/**
 * Shared page frame. On navigation it scrolls to the hash target if there is
 * one (e.g. /#work from another page), otherwise to the top.
 */
const Layout = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
    // `key` changes on every navigation, so clicking "Work" again after
    // scrolling away still scrolls back to it.
  }, [pathname, hash, key]);

  return (
    <div className='mx-auto flex min-h-screen max-w-page flex-col px-5 sm:px-8'>
      <Header />
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/projects', element: <Projects /> },
      { path: '/skills', element: <Skills /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export const Router = () => <RouterProvider router={router} />;

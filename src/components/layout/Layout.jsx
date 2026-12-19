import { useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import useScrollManager from '../../hooks/useScrollManager.js';
import usePageMeta from '../../hooks/usePageMeta.js';

export default function Layout() {
  useScrollManager();
  usePageMeta();

  const { pathname } = useLocation();

  // Анімацію вмикаємо лише після першого переходу між сторінками:
  // при першому завантаженні контент має з'явитися миттєво (швидкість + SEO).
  const firstPathname = useRef(pathname);
  const hasNavigated = useRef(false);
  if (pathname !== firstPathname.current) hasNavigated.current = true;

  return (
    <>
      <Header />
      {/* key змінюється з адресою → main монтується заново і анімація програється для кожної сторінки */}
      <main key={pathname} className={hasNavigated.current ? 'page-transition' : undefined}>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

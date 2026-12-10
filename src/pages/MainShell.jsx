import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import SiteFooter from '../components/SiteFooter';

const MainShell = () => {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-primary">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};

export default MainShell;

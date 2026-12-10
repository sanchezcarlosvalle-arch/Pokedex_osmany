import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

const MainShell = () => {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary lg:pl-64">
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default MainShell;

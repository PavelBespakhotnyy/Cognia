import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar/Sidebar';
import { PrivateHeader } from './PrivateHeader';

export function PrivateLayout() {
  return (
    <div className="private-layout">
      <Sidebar />
      <div className="private-content">
        <PrivateHeader />
        <main className="private-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
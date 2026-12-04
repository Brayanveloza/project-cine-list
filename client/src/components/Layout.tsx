import { Outlet } from 'react-router-dom';
import Header from './Header';
import Notice from './Notice';

function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Notice />
    </>
  );
}

export default Layout;
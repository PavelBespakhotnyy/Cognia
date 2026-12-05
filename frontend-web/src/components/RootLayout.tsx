import { Outlet, useNavigation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';


export function RootLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="landing-container">
      {/* Global loading indicator (thin bar on top) */}
      {isLoading && <div className="global-loader-bar" />}

      <Header />
      
      <main style={{ flex: 1, opacity: isLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}
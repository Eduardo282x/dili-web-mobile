import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from './components/app-layout';
import { SplashScreen } from './components/splash-screen';
import { ChatPage } from './pages/chat/chat-page';
import { HistoryPage } from './pages/history/history-page';
import { HomePage } from './pages/home/home-page';
import { ProfilePage } from './pages/profile/profile-page';
import { QuotePage } from './pages/quote/quote-page';
import { TripPage } from './pages/trip/trip-page';
import { WalletPage } from './pages/wallet/wallet-page';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinished={() => setShowSplash(false)} />;
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="wallet" element={<WalletPage />} />
      </Route>
      <Route path="quote" element={<QuotePage />} />
      <Route path="trip" element={<TripPage />} />
      <Route path="chat" element={<ChatPage />} />
      <Route path="profile" element={<ProfilePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

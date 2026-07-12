import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import HomePage from './pages/HomePage';
import GamesPage from './pages/GamesPage';
import PrepaidsPage from './pages/PrepaidsPage';
import GiftCardsPage from './pages/GiftCardsPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import InGameCurrenciesPage from './pages/InGameCurrenciesPage';
import ProductsPage from './pages/ProductsPage';
import FreePage from './pages/FreePage';
import CalendarPage from './pages/CalendarPage';
import StoresPage from './pages/StoresPage';
import VouchersPage from './pages/VouchersPage';
import NewsPage from './pages/NewsPage';
import RewardsPage from './pages/RewardsPage';
import ProductPage from './pages/ProductPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/prepaids" element={<PrepaidsPage />} />
          <Route path="/gift-cards" element={<GiftCardsPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/in-game-currencies" element={<InGameCurrenciesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/free" element={<FreePage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/vouchers" element={<VouchersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

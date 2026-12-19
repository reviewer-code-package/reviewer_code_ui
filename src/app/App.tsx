import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CardsPage } from '../features/card';
import { MetricsPage } from '../features/metric';
import { ReviewSessionPage } from '../features/reviewsession';
import { Layout } from './Layout';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/cards" replace />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/review-session" element={<ReviewSessionPage />} />
          <Route path="/metrics" element={<MetricsPage />} />
          <Route path="*" element={<Navigate to="/cards" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

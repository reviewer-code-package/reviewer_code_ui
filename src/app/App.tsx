import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MetricsPage } from '../features/metric';
import { Layout } from './Layout';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/metrics" replace />} />
          <Route path="/metrics" element={<MetricsPage />} />
          <Route path="*" element={<Navigate to="/metrics" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

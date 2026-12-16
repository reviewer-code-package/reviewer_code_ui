import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { NotFoundPage, TicketsPage } from '@/pages';

import { MainLayout } from './layouts/MainLayout';
import { Provider } from './provoders';

//подключение провайдера чакры и роутинга
export function App() {
  return (
    <Provider defaultTheme='light'>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/tickets" replace />} />
            <Route index path="tickets" element={<TicketsPage />} />
          </Route>
          <Route path='*' element={<NotFoundPage />}/>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

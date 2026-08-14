import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Dashboard from '../pages/Dashboard';
import Products from '../pages/Products';
import Customers from '../pages/Customers';
import Sales from '../pages/Sales';
import DeliveryChallan from '../pages/DeliveryChallan';
import Purchase from '../pages/Purchase';
import Quotations from '../pages/Quotations';
import Settings from '../pages/Settings';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<Products />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/sales" element={<Sales />} />
      <Route path="/delivery-challan" element={<DeliveryChallan />} />
      <Route path="/purchase" element={<Purchase />} />
      <Route path="/quotations" element={<Quotations />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddSale from './AddSale';
import SalesList from './SalesList';
import SalesPayments from './SalesPayments';

export default function Sales() {
  return (
    <Routes>
      <Route index element={<Navigate to="list" replace />} />
      <Route path="add" element={<AddSale />} />
      <Route path="list" element={<SalesList />} />
      <Route path="payments" element={<SalesPayments />} />
    </Routes>
  );
}
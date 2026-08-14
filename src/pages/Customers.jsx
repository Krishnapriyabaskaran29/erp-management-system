import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddCustomer from './AddCustomer';
import CustomersList from './CustomersList';
import ImportCustomers from './ImportCustomers';

export default function Customers() {
  return (
    <Routes>
      <Route index element={<Navigate to="list" replace />} />
      <Route path="add" element={<AddCustomer />} />
      <Route path="list" element={<CustomersList />} />
      <Route path="import" element={<ImportCustomers />} />
    </Routes>
  );
}
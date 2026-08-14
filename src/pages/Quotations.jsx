import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddQuotation from './AddQuotation';
import QuotationList from './QuotationList';

export default function Quotations() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="list" replace />} />
      <Route path="list" element={<QuotationList />} />
      <Route path="add" element={<AddQuotation />} />
      <Route path="*" element={<Navigate to="list" replace />} />
    </Routes>
  );
}
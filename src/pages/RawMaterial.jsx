import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NewPurchase from './NewPurchase';
import PurchaseList from './PurchaseList';

export default function RawMaterial() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="list" replace />} />
      <Route path="list" element={<PurchaseList />} />
      <Route path="add" element={<NewPurchase />} />
      <Route path="*" element={<Navigate to="list" replace />} />
    </Routes>
  );
}
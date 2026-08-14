import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddDc from './AddDc';
import DcList from './DcList';

export default function DeliveryChallan() { // 👈 Function name "DeliveryChallan" nu maathikoongal
  return (
    <Routes>
      <Route path="/" element={<Navigate to="list" replace />} />
      <Route path="list" element={<DcList />} />
      <Route path="add" element={<AddDc />} />
      <Route path="*" element={<Navigate to="list" replace />} />
    </Routes>
  );
}
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AddItem from './AddItem';
import ItemsList from './ItemsList';
import CategoriesList from './CategoriesList';

export default function Products() {
  return (
    <Routes>
      <Route index element={<Navigate to="list" replace />} />
      <Route path="add" element={<AddItem />} />
      <Route path="list" element={<ItemsList />} />
      <Route path="categories" element={<CategoriesList />} />
    </Routes>
  );
}
const PRODUCTS_KEY = 'erp_products_data';
const EMPLOYEES_KEY = 'erp_employees_data';

const initialProducts = [
  { id: '1', sku: 'IT-020120', name: 'Ring Gauge', category: 'AutoMobile', price: 1500, stock: 12 },
  { id: '2', sku: 'IT-020116', name: 'Washer CNC II OP', category: 'AutoMobile', price: 45, stock: 0 },
  { id: '3', sku: 'IT-020113', name: 'Insert Precision Tool', category: 'Hardware', price: 850, stock: 50 }
];

const initialEmployees = [
  { id: '1', code: 'EMP-1001', name: 'Alex Morgan', email: 'alex@company.com', phone: '+91 98765 43210', role: 'Store Manager' },
  { id: '2', code: 'EMP-1002', name: 'Sarah Connor', email: 'sarah@company.com', phone: '+91 98765 12345', role: 'Inventory Executive' }
];

export const getStoredProducts = () => {
  const data = localStorage.getItem(PRODUCTS_KEY);
  return data ? JSON.parse(data) : initialProducts;
};

export const saveStoredProducts = (products) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const getStoredEmployees = () => {
  const data = localStorage.getItem(EMPLOYEES_KEY);
  return data ? JSON.parse(data) : initialEmployees;
};

export const saveStoredEmployees = (employees) => {
  localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
};
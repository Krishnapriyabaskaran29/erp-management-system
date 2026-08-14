import React from 'react';
import { useLocation } from 'react-router-dom';
import StoreSettings from './StoreSettings';
import SmtpSettings from './SmtpSettings';
import TaxList from './TaxList';
import UnitsList from './UnitsList';
import PaymentTypes from './PaymentTypes';
import ChangePassword from './ChangePassword'; // 👈 Import ChangePassword

export default function Settings() {
  const location = useLocation();

  if (location.pathname.includes('/smtp')) {
    return <SmtpSettings />;
  }

  if (location.pathname.includes('/tax-list') || location.pathname.includes('/tax')) {
    return <TaxList />;
  }

  if (location.pathname.includes('/units-list') || location.pathname.includes('/units')) {
    return <UnitsList />;
  }

  if (location.pathname.includes('/payment-types') || location.pathname.includes('/payment')) {
    return <PaymentTypes />;
  }

  if (location.pathname.includes('/change-password') || location.pathname.includes('/password')) {
    return <ChangePassword />; // 👈 Render ChangePassword
  }

  return <StoreSettings />;
}
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "@shopify/polaris/build/esm/styles.css"; // Polaris Styles
import { AppProvider } from "@shopify/polaris";
import enTranslations from "@shopify/polaris/locales/en.json";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppProvider i18n={enTranslations}>
    <App />
  </AppProvider>
);
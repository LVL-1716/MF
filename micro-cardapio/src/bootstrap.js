import React from 'react';
import ReactDOM from 'react-dom/client';
import Cardapio from './App';

/**
 * Bootstrap.js - Arquivo que contém o código de inicialização
 * Este arquivo é importado dinamicamente pelo index.js para resolver
 * problemas com Module Federation e shared modules
 */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Cardapio />
  </React.StrictMode>
);

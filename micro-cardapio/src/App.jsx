import React, { useState } from 'react';
import CartaoPrato from './components/CartaoPrato';
import PRATOS from './data/pratos';
import './App.css';

/**
 * Componente Cardápio
 * Exibe a lista de pratos disponíveis
 */
const Cardapio = () => {
  // Estado local para rastrear item selecionado (opcional para feedback visual)
  const [ultimoAdicionado, setUltimoAdicionado] = useState(null);

  const handleAdicionar = (prato) => {
    setUltimoAdicionado(prato.id);
    // Remove o feedback visual após 1 segundo
    setTimeout(() => setUltimoAdicionado(null), 1000);
  };

  return (
    <div className="cardapio-container">
      <header className="cardapio-header">
        <h1>🍴 Cardápio Restaurante</h1>
        <p>Selecione seus pratos favoritos</p>
      </header>

      <main className="cardapio-grid">
        {PRATOS.map((prato) => (
          <CartaoPrato
            key={prato.id}
            prato={prato}
            onAdicionar={handleAdicionar}
          />
        ))}
      </main>

      {ultimoAdicionado && (
        <div className="notificacao-sucesso">
          ✓ Item adicionado ao pedido!
        </div>
      )}
    </div>
  );
};

export default Cardapio;

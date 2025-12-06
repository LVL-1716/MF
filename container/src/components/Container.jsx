import React, { Suspense, lazy } from 'react';
import ErrorBoundary from './ErrorBoundary';

/**
 * Componente que carrega dinamicamente o Micro do Cardápio
 * Utiliza React.lazy para lazy loading do componente remoto
 */
const CardapioApp = lazy(() => import('cardapio/CardapioApp'));

/**
 * Componente que carrega dinamicamente o Micro de Pedido
 * Utiliza React.lazy para lazy loading do componente remoto
 */
const PedidoApp = lazy(() => import('pedido/PedidoApp'));

/**
 * Componente Fallback exibido durante o carregamento dos micros
 */
const LoadingFallback = () => (
  <div className="loading-container">
    <div className="spinner"></div>
    <p>Carregando...</p>
  </div>
);

/**
 * Componente Container Principal
 * Orquestra a exibição dos dois micros: Cardápio e Pedido
 */
const Container = () => {
  return (
    <div className="container-app">
      {/* Header do Restaurante */}
      <header className="container-header">
        <div className="header-content">
          <h1>🍽️ Restaurante Online</h1>
          <p>Sistema de Micro Frontends com Module Federation</p>
        </div>
      </header>

      {/* Layout principal com Cardápio e Pedido */}
      <main className="container-main">
        {/* Seção do Cardápio */}
        <section className="secao-cardapio">
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <CardapioApp />
            </Suspense>
          </ErrorBoundary>
        </section>

        {/* Seção do Pedido - Sidebar */}
        <aside className="secao-pedido">
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <PedidoApp />
            </Suspense>
          </ErrorBoundary>
        </aside>
      </main>

      {/* Footer com informações */}
      <footer className="container-footer">
        <p>
          💡 Arquitetura: Container + Micro Cardápio + Micro Pedido
        </p>
        <p>
          Comunicação via eventos globais (window.dispatchEvent)
        </p>
      </footer>
    </div>
  );
};

export default Container;

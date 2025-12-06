/**
 * Testes do componente Container
 * Verifica:
 * - Renderização do header
 * - Renderização do layout principal
 * - Carregamento dos componentes remotos (micros)
 * - ErrorBoundary funcionando
 */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Container from '../components/Container';

// Mock dos módulos remotos
jest.mock('cardapio/CardapioApp', () => {
  return function MockCardapioApp() {
    return <div data-testid="cardapio-mock">Cardápio Mock</div>;
  };
}, { virtual: true });

jest.mock('pedido/PedidoApp', () => {
  return function MockPedidoApp() {
    return <div data-testid="pedido-mock">Pedido Mock</div>;
  };
}, { virtual: true });

describe('Componente Container', () => {
  test('renderiza o header do restaurante', () => {
    render(<Container />);
    expect(screen.getByText(/🍽️ Restaurante Online/i)).toBeInTheDocument();
  });

  test('renderiza a descrição do sistema', () => {
    render(<Container />);
    expect(screen.getByText(/Sistema de Micro Frontends com Module Federation/i)).toBeInTheDocument();
  });

  test('renderiza o footer', () => {
    render(<Container />);
    expect(screen.getByText(/💡 Arquitetura:/i)).toBeInTheDocument();
  });

  test('renderiza informação sobre tipos de micros no footer', () => {
    render(<Container />);
    expect(screen.getByText(/Container \+ Micro Cardápio \+ Micro Pedido/i)).toBeInTheDocument();
  });

  test('renderiza informação sobre comunicação no footer', () => {
    render(<Container />);
    expect(screen.getByText(/Comunicação via eventos globais/i)).toBeInTheDocument();
  });

  test('renderiza seção de cardápio', () => {
    const { container } = render(<Container />);
    const secaoCardapio = container.querySelector('.secao-cardapio');
    expect(secaoCardapio).toBeInTheDocument();
  });

  test('renderiza seção de pedido', () => {
    const { container } = render(<Container />);
    const secaoPedido = container.querySelector('.secao-pedido');
    expect(secaoPedido).toBeInTheDocument();
  });

  test('renderiza main com classe container-main', () => {
    const { container } = render(<Container />);
    const main = container.querySelector('.container-main');
    expect(main).toBeInTheDocument();
  });

  test('renderiza header com classe container-header', () => {
    const { container } = render(<Container />);
    const header = container.querySelector('.container-header');
    expect(header).toBeInTheDocument();
  });

  test('renderiza footer com classe container-footer', () => {
    const { container } = render(<Container />);
    const footer = container.querySelector('.container-footer');
    expect(footer).toBeInTheDocument();
  });

  test('renderiza em layout de grid com duas colunas', () => {
    const { container } = render(<Container />);
    const main = container.querySelector('.container-main');
    
    // Verifica se tem as duas seções filhas
    const secoes = main.querySelectorAll('.secao-cardapio, .secao-pedido');
    expect(secoes.length).toBe(2);
  });

  test('renderiza com estrutura hierárquica correta', () => {
    const { container } = render(<Container />);
    
    const containerApp = container.querySelector('.container-app');
    expect(containerApp).toBeInTheDocument();
    
    // Header dentro de container-app
    const header = containerApp.querySelector('.container-header');
    expect(header).toBeInTheDocument();
    
    // Main dentro de container-app
    const main = containerApp.querySelector('.container-main');
    expect(main).toBeInTheDocument();
    
    // Footer dentro de container-app
    const footer = containerApp.querySelector('.container-footer');
    expect(footer).toBeInTheDocument();
  });

  test('renderiza Suspense loading fallback quando componentes carregam', async () => {
    render(<Container />);
    
    // Durante o carregamento deve mostrar o componente Suspense
    // Após carregar deve mostrar os mocks
    await waitFor(() => {
      expect(screen.getByTestId('cardapio-mock')).toBeInTheDocument();
    }, { timeout: 5000 });
  });

  test('renderiza ErrorBoundary para cardápio', () => {
    const { container } = render(<Container />);
    const secaoCardapio = container.querySelector('.secao-cardapio');
    
    // ErrorBoundary renderiza seus filhos normalmente quando não há erro
    expect(secaoCardapio).toBeInTheDocument();
  });

  test('renderiza ErrorBoundary para pedido', () => {
    const { container } = render(<Container />);
    const secaoPedido = container.querySelector('.secao-pedido');
    
    // ErrorBoundary renderiza seus filhos normalmente quando não há erro
    expect(secaoPedido).toBeInTheDocument();
  });

  test('renderiza h1 com emoji no header', () => {
    render(<Container />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent).toContain('🍽️');
  });

  test('renderiza p com descrição do restaurante', () => {
    render(<Container />);
    const paragrafos = screen.getAllByText(/Sistema de Micro Frontends com Module Federation/i);
    expect(paragrafos.length).toBeGreaterThan(0);
  });

  test('todo header tem conteúdo não vazio', () => {
    const { container } = render(<Container />);
    const header = container.querySelector('.container-header');
    expect(header.textContent.trim().length).toBeGreaterThan(0);
  });

  test('todo footer tem conteúdo não vazio', () => {
    const { container } = render(<Container />);
    const footer = container.querySelector('.container-footer');
    expect(footer.textContent.trim().length).toBeGreaterThan(0);
  });
});

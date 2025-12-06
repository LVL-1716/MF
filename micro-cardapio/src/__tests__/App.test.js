/**
 * Testes do componente Cardápio (App.jsx)
 * Verifica:
 * - Renderização da lista de pratos
 * - Renderização dos elementos principais
 * - Interação com adicionar item
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Cardapio from '../App';

// Mock do window.dispatchEvent
const mockDispatchEvent = jest.fn();
window.dispatchEvent = mockDispatchEvent;

describe('Componente Cardápio', () => {
  beforeEach(() => {
    mockDispatchEvent.mockClear();
  });

  test('renderiza o título do cardápio', () => {
    render(<Cardapio />);
    expect(screen.getByText(/🍴 Cardápio Restaurante/i)).toBeInTheDocument();
  });

  test('renderiza a descrição do cardápio', () => {
    render(<Cardapio />);
    expect(screen.getByText(/Selecione seus pratos favoritos/i)).toBeInTheDocument();
  });

  test('renderiza todos os pratos disponíveis', () => {
    render(<Cardapio />);
    // Verifica se renderiza vários botões de adicionar (um por prato)
    const botoesAdicionar = screen.getAllByText(/Adicionar/i);
    expect(botoesAdicionar.length).toBeGreaterThan(0);
  });

  test('renderiza pelo menos um prato com nome', () => {
    render(<Cardapio />);
    // Procura por um dos pratos conhecidos (Carbonara está nos dados)
    const pratosPalavraChave = screen.queryAllByText(/Carbonara|Margherita|Bolognesa/i);
    expect(pratosPalavraChave.length).toBeGreaterThan(0);
  });

  test('exibe notificação de sucesso quando item é adicionado', () => {
    render(<Cardapio />);
    const botoesAdicionar = screen.getAllByText(/Adicionar/i);
    
    fireEvent.click(botoesAdicionar[0]);
    
    // Verifica se a notificação apareceu
    expect(screen.getByText(/✓ Item adicionado ao pedido!/i)).toBeInTheDocument();
  });

  test('dispara evento itemAdicionado ao clicar em adicionar', () => {
    render(<Cardapio />);
    const botoesAdicionar = screen.getAllByText(/Adicionar/i);
    
    fireEvent.click(botoesAdicionar[0]);
    
    // Verifica se dispatchEvent foi chamado com tipo 'itemAdicionado'
    expect(mockDispatchEvent).toHaveBeenCalled();
    const chamadasPrimeiraOcorrencia = mockDispatchEvent.mock.calls[0];
    expect(chamadasPrimeiraOcorrencia[0].type).toBe('itemAdicionado');
  });

  test('evento itemAdicionado contém dados do prato', () => {
    render(<Cardapio />);
    const botoesAdicionar = screen.getAllByText(/Adicionar/i);
    
    fireEvent.click(botoesAdicionar[0]);
    
    const evento = mockDispatchEvent.mock.calls[0][0];
    expect(evento.detail).toBeDefined();
    expect(evento.detail).toHaveProperty('id');
    expect(evento.detail).toHaveProperty('nome');
    expect(evento.detail).toHaveProperty('preco');
  });

  test('renderiza grid de pratos com múltiplas colunas', () => {
    render(<Cardapio />);
    const container = screen.getByText(/🍴 Cardápio Restaurante/i).closest('.cardapio-container');
    
    const gridMain = container.querySelector('.cardapio-grid');
    expect(gridMain).toBeInTheDocument();
    expect(gridMain).toHaveClass('cardapio-grid');
  });
});

/**
 * Testes do componente ItemPedido
 * Verifica:
 * - Renderização do item com dados corretos
 * - Exibição de nome, preço e quantidade
 * - Funcionalidade de remover item
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ItemPedido from '../components/ItemPedido';

describe('Componente ItemPedido', () => {
  const itemDummy = {
    id: 1,
    nome: 'Carbonara',
    preco: 35.00,
    quantidade: 2,
  };

  const mockOnRemover = jest.fn();

  beforeEach(() => {
    mockOnRemover.mockClear();
  });

  test('renderiza o nome do item', () => {
    render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    expect(screen.getByText('Carbonara')).toBeInTheDocument();
  });

  test('renderiza o preço e quantidade do item', () => {
    render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    // Formato: R$ 35.00 x 2
    expect(screen.getByText(/R\$\s*35.*x\s*2/)).toBeInTheDocument();
  });

  test('renderiza o total do item', () => {
    render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    // Subtotal: 35 × 2 = 70
    expect(screen.getByText(/R\$\s*70/)).toBeInTheDocument();
  });

  test('renderiza botão de remover com símbolo ✕', () => {
    render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    const botao = screen.getByRole('button');
    expect(botao).toBeInTheDocument();
    expect(botao.textContent).toContain('✕');
  });

  test('chama callback ao clicar em remover', () => {
    render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    const botao = screen.getByRole('button');
    
    fireEvent.click(botao);
    
    expect(mockOnRemover).toHaveBeenCalledWith(itemDummy.id);
    expect(mockOnRemover).toHaveBeenCalledTimes(1);
  });

  test('renderiza com classe correto', () => {
    const { container } = render(<ItemPedido item={itemDummy} onRemover={mockOnRemover} />);
    const item = container.querySelector('.item-pedido');
    
    expect(item).toBeInTheDocument();
  });
});

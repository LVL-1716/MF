/**
 * Testes do componente CartaoPrato
 * Verifica:
 * - Renderização do cartão com dados do prato
 * - Exibição de nome, descrição e preço
 * - Callback ao clicar em adicionar
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CartaoPrato from '../components/CartaoPrato';

describe('Componente CartaoPrato', () => {
  const pratoDummy = {
    id: 1,
    nome: 'Carbonara',
    descricao: 'Pasta italiana com ovos, queijo e bacon',
    preco: 35.00,
  };

  const mockOnAdicionar = jest.fn();

  beforeEach(() => {
    mockOnAdicionar.mockClear();
  });

  test('renderiza o nome do prato', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    expect(screen.getByText(pratoDummy.nome)).toBeInTheDocument();
  });

  test('renderiza a descrição do prato', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    expect(screen.getByText(pratoDummy.descricao)).toBeInTheDocument();
  });

  test('renderiza o preço formatado', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    const precoText = screen.getByText(/R\$\s*35/);
    expect(precoText).toBeInTheDocument();
  });

  test('renderiza botão de adicionar', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    const botao = screen.getByRole('button', { name: /Adicionar/i });
    expect(botao).toBeInTheDocument();
  });

  test('chama callback ao clicar em adicionar', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    const botao = screen.getByRole('button', { name: /Adicionar/i });
    
    fireEvent.click(botao);
    
    expect(mockOnAdicionar).toHaveBeenCalledWith(pratoDummy);
    expect(mockOnAdicionar).toHaveBeenCalledTimes(1);
  });

  test('renderiza cartão com classe correto', () => {
    const { container } = render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    const cartao = container.querySelector('.cartao-prato');
    
    expect(cartao).toBeInTheDocument();
    expect(cartao).toHaveClass('cartao-prato');
  });

  test('renderiza com dados de múltiplos pratos diferentes', () => {
    const prato2 = {
      id: 2,
      nome: 'Margherita',
      descricao: 'Pizza italiana com tomate e mozzarela',
      preco: 28.00,
    };

    const { rerender } = render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    expect(screen.getByText('Carbonara')).toBeInTheDocument();

    rerender(<CartaoPrato prato={prato2} onAdicionar={mockOnAdicionar} />);
    expect(screen.getByText('Margherita')).toBeInTheDocument();
    expect(screen.getByText(/Pizza italiana com tomate e mozzarela/)).toBeInTheDocument();
  });

  test('botão é interativo e responde a múltiplos cliques', () => {
    render(<CartaoPrato prato={pratoDummy} onAdicionar={mockOnAdicionar} />);
    const botao = screen.getByRole('button', { name: /Adicionar/i });
    
    fireEvent.click(botao);
    fireEvent.click(botao);
    fireEvent.click(botao);
    
    expect(mockOnAdicionar).toHaveBeenCalledTimes(3);
  });
});

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartaoPrato from '../CartaoPrato';

describe('CartaoPrato Component', () => {
  const mockPrato = {
    id: 1,
    nome: 'Carbonara',
    descricao: 'Massa com ovos e bacon',
    preco: 35.90,
  };

  const mockOnAdicionar = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza corretamente os dados do prato', () => {
    render(
      <CartaoPrato prato={mockPrato} onAdicionar={mockOnAdicionar} />
    );

    expect(screen.getByText('Carbonara')).toBeInTheDocument();
    expect(screen.getByText('Massa com ovos e bacon')).toBeInTheDocument();
    expect(screen.getByText(/R\$ 35,90/)).toBeInTheDocument();
  });

  test('chama callback ao clicar no botão Adicionar', () => {
    render(
      <CartaoPrato prato={mockPrato} onAdicionar={mockOnAdicionar} />
    );

    const button = screen.getByRole('button', { name: /Adicionar/i });
    fireEvent.click(button);

    expect(mockOnAdicionar).toHaveBeenCalledWith(mockPrato);
    expect(mockOnAdicionar).toHaveBeenCalledTimes(1);
  });

  test('renderiza botão com texto correto', () => {
    render(
      <CartaoPrato prato={mockPrato} onAdicionar={mockOnAdicionar} />
    );

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Adicionar ao Pedido');
  });

  test('renderiza card com classe correcta', () => {
    const { container } = render(
      <CartaoPrato prato={mockPrato} onAdicionar={mockOnAdicionar} />
    );

    const card = container.querySelector('.cartao-prato');
    expect(card).toBeInTheDocument();
  });
});

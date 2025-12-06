import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Cardapio from '../App';
import * as pratos from '../data/pratos';

// Mock dos dados de pratos
jest.mock('../data/pratos', () => ({
  __esModule: true,
  default: [
    {
      id: 1,
      nome: 'Carbonara',
      descricao: 'Massa com ovos e bacon',
      preco: 35.90,
    },
    {
      id: 2,
      nome: 'Margherita',
      descricao: 'Clássica italiana',
      preco: 28.50,
    },
  ],
}));

describe('Cardapio App Component', () => {
  test('renderiza corretamente o header do cardápio', () => {
    render(<Cardapio />);

    expect(screen.getByText(/Cardápio Restaurante/i)).toBeInTheDocument();
    expect(screen.getByText(/Selecione seus pratos favoritos/i)).toBeInTheDocument();
  });

  test('renderiza todos os pratos da lista', () => {
    render(<Cardapio />);

    expect(screen.getByText('Carbonara')).toBeInTheDocument();
    expect(screen.getByText('Margherita')).toBeInTheDocument();
  });

  test('dispara evento customizado ao adicionar prato', async () => {
    const dispatchEventSpy = jest.spyOn(window, 'dispatchEvent');

    render(<Cardapio />);

    const buttons = screen.getAllByRole('button', { name: /Adicionar/i });
    fireEvent.click(buttons[0]);

    await waitFor(() => {
      expect(dispatchEventSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'itemAdicionado',
        })
      );
    });

    dispatchEventSpy.mockRestore();
  });

  test('mostra notificação ao adicionar item', async () => {
    render(<Cardapio />);

    const buttons = screen.getAllByRole('button', { name: /Adicionar/i });
    fireEvent.click(buttons[0]);

    await waitFor(() => {
      expect(screen.getByText(/Item adicionado ao pedido/i)).toBeInTheDocument();
    });
  });

  test('notificação desaparece após 1 segundo', async () => {
    jest.useFakeTimers();
    render(<Cardapio />);

    const buttons = screen.getAllByRole('button', { name: /Adicionar/i });
    fireEvent.click(buttons[0]);

    expect(screen.getByText(/Item adicionado ao pedido/i)).toBeInTheDocument();

    jest.advanceTimersByTime(1100);

    expect(screen.queryByText(/Item adicionado ao pedido/i)).not.toBeInTheDocument();

    jest.useRealTimers();
  });

  test('renderiza quantidade correta de cards', () => {
    const { container } = render(<Cardapio />);
    const cards = container.querySelectorAll('.cartao-prato');

    expect(cards).toHaveLength(2);
  });
});

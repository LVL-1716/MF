/**
 * Testes do componente Pedido (App.jsx)
 * Verifica:
 * - Renderização correta dos elementos
 * - Estrutura da página
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Pedido from '../App';

describe('Componente Pedido', () => {
  test('renderiza o título do pedido', () => {
    render(<Pedido />);
    expect(screen.getByText(/📋 Seu Pedido/i)).toBeInTheDocument();
  });

  test('renderiza mensagem quando pedido está vazio', () => {
    render(<Pedido />);
    expect(screen.getByText(/Nenhum item no pedido/i)).toBeInTheDocument();
  });

  test('renderiza estrutura principal corretamente', () => {
    const { container } = render(<Pedido />);
    const pedidoContainer = container.querySelector('.pedido-container');
    expect(pedidoContainer).toBeInTheDocument();
  });

  test('renderiza header do pedido', () => {
    const { container } = render(<Pedido />);
    const header = container.querySelector('.pedido-header');
    expect(header).toBeInTheDocument();
  });

  test('renderiza subtexto quando pedido vazio', () => {
    render(<Pedido />);
    expect(screen.getByText(/Selecione pratos do cardápio para adicionar/i)).toBeInTheDocument();
  });
});

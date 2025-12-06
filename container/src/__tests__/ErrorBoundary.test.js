/**
 * Testes do componente ErrorBoundary
 * Verifica:
 * - Renderização normal de filhos sem erros
 * - Captura e exibição de erros
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ErrorBoundary from '../components/ErrorBoundary';

// Componente que dispara erro
const ComponenteComErro = () => {
  throw new Error('Erro proposital para teste');
};

// Componente normal
const ComponenteNormal = () => {
  return <div>Conteúdo Normal</div>;
};

describe('Componente ErrorBoundary', () => {

  test('renderiza filhos normalmente sem erros', () => {
    render(
      <ErrorBoundary>
        <ComponenteNormal />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Conteúdo Normal')).toBeInTheDocument();
  });

  test('renderiza múltiplos filhos sem erros', () => {
    render(
      <ErrorBoundary>
        <ComponenteNormal />
        <div>Outro conteúdo</div>
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Conteúdo Normal')).toBeInTheDocument();
    expect(screen.getByText('Outro conteúdo')).toBeInTheDocument();
  });

  test('exibe aviso quando erro é capturado', () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    render(
      <ErrorBoundary>
        <ComponenteComErro />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/⚠️/i)).toBeInTheDocument();
    
    consoleErrorSpy.mockRestore();
  });

  test('renderiza com estrutura correta', () => {
    const { container } = render(
      <ErrorBoundary>
        <ComponenteNormal />
      </ErrorBoundary>
    );
    
    expect(container.querySelector('div')).toBeInTheDocument();
  });
});

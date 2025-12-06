import React from 'react';

/**
 * Error Boundary Component
 * Captura erros de componentes filhos
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Erro capturado pelo ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '20px',
          textAlign: 'center',
          color: '#d32f2f',
        }}>
          <h2>⚠️ Erro ao carregar o componente</h2>
          <p>{this.state.error?.message || 'Erro desconhecido'}</p>
          <p style={{ fontSize: '12px', marginTop: '10px' }}>
            Recarregue a página ou tente novamente
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

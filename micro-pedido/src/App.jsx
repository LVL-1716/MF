import React, { useState, useEffect } from 'react';
import ItemPedido from './components/ItemPedido';
import './App.css';

/**
 * Componente Pedido
 * Gerencia e exibe os itens adicionados ao pedido
 */
const Pedido = () => {
  // Estado para armazenar os itens do pedido
  const [itensPedido, setItensPedido] = useState([]);

  /**
   * Efeito para escutar eventos de adição de itens
   * Utiliza window.addEventListener para comunicação entre micros
   */
  useEffect(() => {
    const handleItemAdicionado = (event) => {
      const prato = event.detail;

      setItensPedido((prevItens) => {
        // Verifica se o item já existe no pedido
        const itemExistente = prevItens.find((item) => item.id === prato.id);

        if (itemExistente) {
          // Se existe, incrementa a quantidade
          return prevItens.map((item) =>
            item.id === prato.id
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          );
        }

        // Se não existe, adiciona como novo item
        return [
          ...prevItens,
          {
            id: prato.id,
            nome: prato.nome,
            preco: prato.preco,
            quantidade: 1,
          },
        ];
      });
    };

    // Registra o listener para o evento customizado
    window.addEventListener('itemAdicionado', handleItemAdicionado);

    // Cleanup: remove o listener quando o componente é desmontado
    return () => {
      window.removeEventListener('itemAdicionado', handleItemAdicionado);
    };
  }, []);

  /**
   * Efeito para escutar eventos de remoção de itens
   */
  useEffect(() => {
    const handleItemRemovido = (event) => {
      const { id } = event.detail;

      setItensPedido((prevItens) =>
        prevItens.filter((item) => item.id !== id)
      );
    };

    window.addEventListener('itemRemovido', handleItemRemovido);

    return () => {
      window.removeEventListener('itemRemovido', handleItemRemovido);
    };
  }, []);

  // Calcula o total do pedido
  const total = itensPedido.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  // Calcula a quantidade de itens
  const totalItens = itensPedido.reduce(
    (acc, item) => acc + item.quantidade,
    0
  );

  const handleRemover = (id) => {
    setItensPedido((prevItens) =>
      prevItens.filter((item) => item.id !== id)
    );
  };

  const handleLimparPedido = () => {
    setItensPedido([]);
    // Dispara evento de pedido finalizado
    window.dispatchEvent(new CustomEvent('pedidoFinalizado'));
  };

  return (
    <div className="pedido-container">
      <header className="pedido-header">
        <h2>📋 Seu Pedido</h2>
        <span className="contador-itens">
          {totalItens > 0 && `${totalItens} item${totalItens > 1 ? 's' : ''}`}
        </span>
      </header>

      <main className="pedido-conteudo">
        {itensPedido.length === 0 ? (
          <div className="pedido-vazio">
            <p>Nenhum item no pedido</p>
            <p className="pedido-subtexto">
              Selecione pratos do cardápio para adicionar
            </p>
          </div>
        ) : (
          <div className="pedido-lista">
            {itensPedido.map((item) => (
              <ItemPedido
                key={item.id}
                item={item}
                onRemover={handleRemover}
              />
            ))}
          </div>
        )}
      </main>

      {itensPedido.length > 0 && (
        <footer className="pedido-footer">
          <div className="resumo-pedido">
            <div className="linha-total">
              <span>Subtotal:</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
            <div className="linha-taxa">
              <span>Taxa de entrega:</span>
              <span>R$ 5.00</span>
            </div>
            <div className="linha-final">
              <strong>Total:</strong>
              <strong>R$ {(total + 5).toFixed(2)}</strong>
            </div>
          </div>

          <div className="pedido-acoes">
            <button className="btn-limpar" onClick={handleLimparPedido}>
              Limpar Pedido
            </button>
            <button className="btn-confirmar">
              Confirmar Pedido
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Pedido;

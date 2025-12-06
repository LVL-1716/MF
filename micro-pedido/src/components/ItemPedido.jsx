import React from 'react';
import './ItemPedido.css';

/**
 * Componente ItemPedido
 * Exibe um item do pedido com quantidade, preço e opção de remover
 * 
 * @param {Object} item - Objeto contendo id, nome, preco, quantidade
 * @param {Function} onRemover - Callback chamado quando o item é removido
 */
const ItemPedido = ({ item, onRemover }) => {
  const totalItem = item.preco * item.quantidade;

  const handleRemover = () => {
    // Dispara um evento global para notificar remoção
    window.dispatchEvent(
      new CustomEvent('itemRemovido', {
        detail: { id: item.id },
      })
    );

    if (onRemover) {
      onRemover(item.id);
    }
  };

  return (
    <div className="item-pedido">
      <div className="item-info">
        <h4 className="item-nome">{item.nome}</h4>
        <p className="item-detalhes">
          R$ {item.preco.toFixed(2)} x {item.quantidade}
        </p>
      </div>
      <div className="item-actions">
        <span className="item-total">
          R$ {totalItem.toFixed(2)}
        </span>
        <button className="btn-remover" onClick={handleRemover} title="Remover item">
          ✕
        </button>
      </div>
    </div>
  );
};

export default ItemPedido;

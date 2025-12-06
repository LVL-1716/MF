import React from 'react';
import './CartaoPrato.css';

/**
 * Componente CartaoPrato
 * Exibe um prato com suas informações e botão para adicionar ao pedido
 * 
 * @param {Object} prato - Objeto contendo id, nome, descricao, preco e imagem
 * @param {Function} onAdicionar - Callback chamado quando o botão é clicado
 */
const CartaoPrato = ({ prato, onAdicionar }) => {
  const handleClick = () => {
    // Dispara um evento global para notificar que um item foi adicionado
    window.dispatchEvent(
      new CustomEvent('itemAdicionado', {
        detail: prato,
      })
    );

    // Chama o callback local
    if (onAdicionar) {
      onAdicionar(prato);
    }
  };

  return (
    <div className="cartao-prato">
      <div className="prato-imagem">{prato.imagem}</div>
      <div className="prato-conteudo">
        <h3 className="prato-nome">{prato.nome}</h3>
        <p className="prato-descricao">{prato.descricao}</p>
        <div className="prato-footer">
          <span className="prato-preco">R$ {prato.preco.toFixed(2)}</span>
          <button className="btn-adicionar" onClick={handleClick}>
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartaoPrato;

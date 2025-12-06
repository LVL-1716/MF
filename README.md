# 🍽️ Micro Frontends - Restaurante Online

Projeto de demonstração de arquitetura **Micro Frontends** com **React** e **Webpack Module Federation**. O sistema é dividido em três aplicações independentes que se comunicam através de eventos globais.

## 📋 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────┐
│         Container App (Port 3000)           │
│  ┌──────────────────────┬──────────────────┐│
│  │                      │                  ││
│  │  Micro Cardápio      │  Micro Pedido    ││
│  │  (Port 3001)         │  (Port 3002)     ││
│  │                      │                  ││
│  │ Lista de Pratos      │ Itens no Pedido  ││
│  │ + Adicionar Item     │ + Total          ││
│  │                      │                  ││
│  └──────────────────────┴──────────────────┘│
│                                             │
│  Comunicação: window.dispatchEvent          │
└─────────────────────────────────────────────┘
```

## 📁 Estrutura do Projeto

```
MF/
├── container/                # Aplicação Container
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Container.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── webpack.config.js
│   └── package.json
│
├── micro-cardapio/          # Micro Frontend - Cardápio
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── CartaoPrato.jsx
│   │   │   └── CartaoPrato.css
│   │   ├── data/
│   │   │   └── pratos.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── webpack.config.js
│   └── package.json
│
├── micro-pedido/            # Micro Frontend - Pedido
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemPedido.jsx
│   │   │   └── ItemPedido.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── webpack.config.js
│   └── package.json
│
└── README.md                # Esta documentação
```

## ⚙️ Funcionalidades

### 🍴 Micro Cardápio
- Exibe lista de pratos com:
  - Nome do prato
  - Descrição
  - Preço
  - Emoji representativo
  - Botão "Adicionar ao Pedido"
- Dados estáticos (6 pratos diferentes)
- Notificação visual ao adicionar item
- Responsive design

### 📋 Micro Pedido
- Exibe itens adicionados ao pedido
- Mostra:
  - Nome do prato
  - Quantidade
  - Preço unitário
  - Subtotal do item
  - Botão para remover
- Calcula automaticamente:
  - Total de itens
  - Subtotal
  - Taxa de entrega (fixa)
  - Total final
- Botões para limpar pedido e confirmar
- Responsive design

### 🔗 Container
- Integra os dois micros
- Layout com Cardápio e Pedido lado a lado
- Responsivo para tablets e mobile
- Loading states com spinner
- Header e Footer com informações

## 🚀 Como Rodar

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Instalação e Execução

#### 1️⃣ Instalar dependências de cada micro

```bash
# Terminal 1 - Micro Cardápio
cd micro-cardapio
npm install

# Terminal 2 - Micro Pedido
cd micro-pedido
npm install

# Terminal 3 - Container
cd container
npm install
```

#### 2️⃣ Iniciar os servidores (em terminais diferentes)

```bash
# Terminal 1 - Micro Cardápio (porta 3001)
cd micro-cardapio
npm start

# Terminal 2 - Micro Pedido (porta 3002)
cd micro-pedido
npm start

# Terminal 3 - Container (porta 3000)
cd container
npm start
```

#### 3️⃣ Acessar a aplicação

Abra seu navegador e acesse:
```
http://localhost:3000
```

> ⚠️ **IMPORTANTE**: Todos os três servidores devem estar rodando simultaneamente para que a aplicação funcione corretamente.

### Build para Produção

```bash
# Micro Cardápio
cd micro-cardapio
npm run build

# Micro Pedido
cd micro-pedido
npm run build

# Container
cd container
npm run build
```

Os arquivos compilados serão gerados na pasta `dist` de cada projeto.

## 💬 Como Funciona a Comunicação

### Arquitetura de Eventos Globais

A comunicação entre os micros é feita através de **eventos customizados do JavaScript**, utilizando a API `window.dispatchEvent()`.

#### 1️⃣ Evento: `itemAdicionado`

**Disparado por**: Micro Cardápio
**Consumido por**: Micro Pedido

```javascript
// Micro Cardápio - Dispara o evento
window.dispatchEvent(
  new CustomEvent('itemAdicionado', {
    detail: prato, // { id, nome, descricao, preco, imagem }
  })
);
```

```javascript
// Micro Pedido - Escuta o evento
window.addEventListener('itemAdicionado', (event) => {
  const prato = event.detail;
  // Adiciona ou incrementa quantidade no pedido
});
```

#### 2️⃣ Evento: `itemRemovido`

**Disparado por**: Micro Pedido
**Consumido por**: Micro Pedido (auto-sincronização)

```javascript
// Micro Pedido - Dispara o evento
window.dispatchEvent(
  new CustomEvent('itemRemovido', {
    detail: { id: item.id },
  })
);
```

#### 3️⃣ Evento: `pedidoFinalizado`

**Disparado por**: Micro Pedido (ao clicar "Limpar Pedido")
**Consumido por**: Qualquer micro que queira reagir

```javascript
window.dispatchEvent(new CustomEvent('pedidoFinalizado'));
```

### Fluxo de Dados

```
┌─────────────────────────────────────────────┐
│  Usuário clica em "Adicionar ao Pedido"     │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│  Micro Cardápio dispara 'itemAdicionado'    │
└────────────────┬────────────────────────────┘
                 │
                 ▼ window.dispatchEvent()
┌─────────────────────────────────────────────┐
│  Micro Pedido escuta o evento               │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│  Atualiza estado (itensPedido)              │
│  - Adiciona novo item OU                    │
│  - Incrementa quantidade se já existe       │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│  Micro Pedido re-renderiza com novo item    │
└─────────────────────────────────────────────┘
```

## 🔧 Webpack Module Federation

### Configuração no Micro Cardápio (`webpack.config.js`)

```javascript
new ModuleFederationPlugin({
  name: 'cardapio',                    // Nome único do micro
  filename: 'remoteEntry.js',          // Arquivo de entrada remota
  exposes: {
    './CardapioApp': './src/App',      // Exporta o componente
  },
  shared: {
    react: { singleton: true },        // Compartilha React
    'react-dom': { singleton: true },
  },
})
```

### Configuração no Container (`webpack.config.js`)

```javascript
new ModuleFederationPlugin({
  name: 'container',
  remotes: {
    // Define de onde carregar cada micro
    cardapio: 'cardapio@http://localhost:3001/remoteEntry.js',
    pedido: 'pedido@http://localhost:3002/remoteEntry.js',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

### Importação Dinâmica no Container

```javascript
// React.lazy para lazy loading dos micros
const CardapioApp = lazy(() => import('cardapio/CardapioApp'));
const PedidoApp = lazy(() => import('pedido/PedidoApp'));

// Suspense para mostrar loading enquanto carrega
<Suspense fallback={<LoadingFallback />}>
  <CardapioApp />
</Suspense>
```

## 🎨 Tecnologias Utilizadas

- **React 18.2.0** - Biblioteca de UI
- **Webpack 5.89.0** - Bundler com Module Federation
- **Babel** - Transpiler para JavaScript moderno
- **CSS 3** - Estilização com Grid e Flexbox
- **Module Federation** - Compartilhamento de código entre micros

## 📝 Boas Práticas Implementadas

### 1️⃣ **Componentes Reaproveitáveis**
- `CartaoPrato`: Componente reutilizável para cada prato
- `ItemPedido`: Componente reutilizável para cada item no pedido
- Separação clara de responsabilidades

### 2️⃣ **Organização de Diretórios**
```
src/
├── components/    # Componentes React
├── data/          # Dados e constantes
├── App.jsx        # Componente principal
├── App.css        # Estilos do componente
└── index.js       # Ponto de entrada
```

### 3️⃣ **Comentários e Documentação**
- Cada componente tem comentários explicativos
- JSDoc comentários descrevem props e funcionalidade
- Estrutura clara e legível

### 4️⃣ **Responsividade**
- Media queries para tablets (1024px)
- Media queries para mobile (640px)
- Grid e Flexbox para layouts adaptativos

### 5️⃣ **Comunicação Entre Micros**
- Usando eventos globais (baixo acoplamento)
- Fácil de estender com novos eventos
- Escalável para múltiplos micros

### 6️⃣ **Lazy Loading**
- React.lazy() para carregar componentes sob demanda
- Suspense para states de carregamento
- Melhor performance inicial

### 7️⃣ **Estado Local vs Global**
- Cada micro gerencia seu próprio estado
- Sem dependência de store global
- Independência entre micros

## 🧪 Testando Cada Micro Individualmente

### Testar apenas o Micro Cardápio
```bash
cd micro-cardapio
npm start
# Acesse http://localhost:3001
```

Você verá apenas o cardápio em modo standalone.

### Testar apenas o Micro Pedido
```bash
cd micro-pedido
npm start
# Acesse http://localhost:3002
```

Você verá um pedido vazio (não receberá eventos de adição).

### Testar a Integração Completa
Rode os três servidores conforme instruções em "Como Rodar" acima.

## 🔍 Fluxo de Desenvolvimento

1. **Desenvolver um micro**: Rode apenas esse micro isolado
2. **Testar integração**: Rode Container + Micro
3. **Integração total**: Rode todos os três
4. **Build**: Execute `npm run build` em cada um
5. **Deploy**: Hospede cada micro em um servidor diferente

## 🐛 Troubleshooting

### Erro: "Failed to fetch..."
**Solução**: Certifique-se de que todos os três servidores estão rodando nas portas corretas (3000, 3001, 3002).

### Eventos não são disparados
**Solução**: Verifique o console do navegador para erros. Certifique-se de que os listeners estão registrados no `useEffect`.

### Componentes não carregam
**Solução**: Verifique se os `remotes` no Container estão apontando para as URLs corretas dos micros.

### CORS Error
**Solução**: O webpack.config.js do Container inclui headers de CORS. Se ainda houver problemas, verifique o console do navegador.

## 📚 Recursos Adicionais

### Links Úteis
- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev/)
- [Micro Frontends Architecture](https://micro-frontends.org/)

### Conceitos Relacionados
- **Single-SPA**: Framework para micro frontends
- **iframes**: Alternativa para isolamento de micros
- **Web Components**: Outro padrão para componentes isolados

## 📄 Licença

Este projeto é um exercício educacional para fins de aprendizado.

## 👨‍💻 Autor

Projeto desenvolvido como exercício de Micro Frontends com React e Webpack Module Federation.

---

**Divirta-se explorando a arquitetura de Micro Frontends! 🚀**

import '@testing-library/jest-dom';

// Mock de window.dispatchEvent para testes
global.window.dispatchEvent = jest.fn();

import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';

const mockProduct = { id: 1, name: 'iPhone 15', price: 999, image: '', category: 'Phones', description: '' };

const AddButton = () => {
  const { addItem, totalItems } = useCart();
  return (
    <>
      <button onClick={() => addItem(mockProduct)}>Add</button>
      <span>Total: {totalItems}</span>
    </>
  );
};

describe('Cart', () => {
  it('starts with 0 items', () => {
    render(<CartProvider><AddButton /></CartProvider>);
    expect(screen.getByText('Total: 0')).toBeInTheDocument();
  });

  it('adds an item to cart', () => {
    render(<CartProvider><AddButton /></CartProvider>);
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByText('Total: 1')).toBeInTheDocument();
  });

  it('increments quantity when same item added twice', () => {
    render(<CartProvider><AddButton /></CartProvider>);
    fireEvent.click(screen.getByText('Add'));
    fireEvent.click(screen.getByText('Add'));
    expect(screen.getByText('Total: 2')).toBeInTheDocument();
  });
});
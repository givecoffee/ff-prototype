import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import AlertButton from '../AlertButton';
import Toolbar from '../Toolbar';

// --- Normal cases ---
test('renders button with correct label', () => {
  render(<AlertButton message="Hello!">Click Me</AlertButton>);
  expect(screen.getByText('Click Me')).toBeInTheDocument();
});

test('fires alert with correct message on click', () => {
  const spy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<AlertButton message="Downloading!">Download File</AlertButton>);
  fireEvent.click(screen.getByText('Download File'));
  expect(spy).toHaveBeenCalledWith('Downloading!');
  spy.mockRestore();
});

test('toolbar renders all buttons', () => {
  render(<Toolbar />);
  expect(screen.getByText('Download File')).toBeInTheDocument();
  expect(screen.getByText('Share Document')).toBeInTheDocument();
  expect(screen.getByText('Print Page')).toBeInTheDocument();
});

// --- Edge cases ---
test('button with empty message fires alert with empty string', () => {
  const spy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<AlertButton message="">Empty Message</AlertButton>);
  fireEvent.click(screen.getByText('Empty Message'));
  expect(spy).toHaveBeenCalledWith('');
  spy.mockRestore();
});

test('button with whitespace-only message fires alert with whitespace', () => {
  const spy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<AlertButton message="   ">Whitespace Only</AlertButton>);
  fireEvent.click(screen.getByText('Whitespace Only'));
  expect(spy).toHaveBeenCalledWith('   ');
  spy.mockRestore();
});

test('button with special characters fires correct alert', () => {
  const spy = vi.spyOn(window, 'alert').mockImplementation(() => {});
  render(<AlertButton message="Special chars: !@#$">Special Chars</AlertButton>);
  fireEvent.click(screen.getByText('Special Chars'));
  expect(spy).toHaveBeenCalledWith('Special chars: !@#$');
  spy.mockRestore();
});
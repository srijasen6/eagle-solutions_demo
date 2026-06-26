import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Eagle Solutions heading', () => {
  render(<App />);
  expect(screen.getByText(/Eagle Solutions/i)).toBeInTheDocument();
});

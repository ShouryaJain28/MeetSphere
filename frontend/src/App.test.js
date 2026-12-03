import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('axios', () => ({
  create: () => ({
    get: jest.fn(),
    post: jest.fn(),
  }),
}));

test('renders the landing page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /connect with your loved ones/i })).toBeInTheDocument();
});

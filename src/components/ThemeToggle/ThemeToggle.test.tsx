import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { en } from '@/i18n/en';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { ThemeProvider } from '@/theme/ThemeProvider';

import { ThemeToggle } from './ThemeToggle';

const renderToggle = () =>
  render(
    <LanguageProvider>
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    </LanguageProvider>,
  );

describe('ThemeToggle', () => {
  it('uses the dark theme by default', () => {
    renderToggle();

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('uses the light theme when the system prefers it', () => {
    vi.mocked(window.matchMedia).mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);

    renderToggle();

    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('switches the theme and saves the choice', async () => {
    const user = userEvent.setup();

    renderToggle();

    await user.click(
      screen.getByRole('button', { name: en.header.themeToLight }),
    );

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('olga-portfolio-theme')).toBe('light');
    expect(
      screen.getByRole('button', { name: en.header.themeToDark }),
    ).toBeInTheDocument();
  });
});

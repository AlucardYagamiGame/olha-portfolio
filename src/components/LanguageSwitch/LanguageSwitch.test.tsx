import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { LanguageProvider } from '@/i18n/LanguageProvider';

import { LanguageSwitch } from './LanguageSwitch';

const renderSwitch = () =>
  render(
    <LanguageProvider>
      <LanguageSwitch />
    </LanguageProvider>,
  );

const getButton = (name: 'EN' | 'UA') => screen.getByRole('button', { name });

describe('LanguageSwitch', () => {
  it('uses English for a non-Ukrainian browser', () => {
    renderSwitch();

    expect(getButton('EN')).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.lang).toBe('en');
  });

  it('uses Ukrainian for a Ukrainian browser', () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('uk-UA');

    renderSwitch();

    expect(getButton('UA')).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.lang).toBe('uk');
  });

  it('switches the language and saves the choice', async () => {
    const user = userEvent.setup();

    renderSwitch();
    await user.click(getButton('UA'));

    expect(getButton('UA')).toHaveAttribute('aria-pressed', 'true');
    expect(getButton('EN')).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.lang).toBe('uk');
    expect(localStorage.getItem('olga-portfolio-language')).toBe('ua');
  });
});

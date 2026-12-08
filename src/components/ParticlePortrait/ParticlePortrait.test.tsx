import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import indexHtml from '../../../index.html?raw';

import type { Theme } from '@/theme/ThemeContext';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const PHONE_QUERY = '(max-width: 639px)';
const LABEL = 'Portrait of the developer';

const createMedia = () => {
  const matches = new Map<string, boolean>();
  const listeners = new Map<string, Set<(event: unknown) => void>>();
  const listenersFor = (query: string) => {
    const set = listeners.get(query) ?? new Set();

    listeners.set(query, set);

    return set;
  };

  return {
    matchMedia: (query: string) => {
      const add = (_: string, listener: (event: unknown) => void) =>
        listenersFor(query).add(listener);
      const remove = (_: string, listener: (event: unknown) => void) =>
        listenersFor(query).delete(listener);

      return {
        media: query,
        get matches() {
          return matches.get(query) ?? false;
        },
        addEventListener: add,
        removeEventListener: remove,
        addListener: (listener: (event: unknown) => void) => add('', listener),
        removeListener: (listener: (event: unknown) => void) =>
          remove('', listener),
      } as unknown as MediaQueryList;
    },
    set: (query: string, value: boolean) => {
      matches.set(query, value);
      listenersFor(query).forEach((listener) =>
        listener({ matches: value, media: query }),
      );
    },
  };
};

let images: FakeImage[] = [];

class FakeImage extends EventTarget {
  src = '';
  srcset = '';
  sizes = '';
  onload: ((event: Event) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;

  constructor() {
    super();
    images.push(this);
  }

  get largeScreenUrl() {
    if (!this.srcset) {
      return this.src;
    }

    return this.srcset
      .split(',')
      .map((candidate) => candidate.trim().split(' '))
      .sort((a, b) => parseInt(b[1], 10) - parseInt(a[1], 10))[0][0];
  }

  settle(type: 'load' | 'error') {
    const event = new Event(type);

    (type === 'load' ? this.onload : this.onerror)?.(event);
    this.dispatchEvent(event);
  }
}

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  observe = vi.fn();
  disconnect = vi.fn();

  constructor() {
    FakeResizeObserver.instances.push(this);
  }
}

class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  observe = vi.fn();
  disconnect = vi.fn();

  constructor(
    private callback: (entries: { isIntersecting: boolean }[]) => void,
  ) {
    FakeIntersectionObserver.instances.push(this);
  }

  emit(isIntersecting: boolean) {
    this.callback([{ isIntersecting }]);
  }
}

const context = {
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  drawImage: vi.fn(),
};

let media = createMedia();
let frames = new Map<number, FrameRequestCallback>();
let lastFrameId = 0;

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.clearAllMocks();

  media = createMedia();
  window.matchMedia = vi.fn(media.matchMedia);
  images = [];
  frames = new Map();
  lastFrameId = 0;
  FakeResizeObserver.instances = [];
  FakeIntersectionObserver.instances = [];

  vi.stubGlobal('Image', FakeImage);
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(++lastFrameId, callback);

    return lastFrameId;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  vi.stubGlobal('devicePixelRatio', 3);
  vi.spyOn(Math, 'random').mockReturnValue(0.5);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    context as unknown as ReturnType<HTMLCanvasElement['getContext']>,
  );
  vi.spyOn(
    HTMLCanvasElement.prototype,
    'getBoundingClientRect',
  ).mockReturnValue({ width: 100 } as DOMRect);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const renderPortrait = async (initial: Theme) => {
  const { ThemeContext } = await import('@/theme/ThemeContext');
  const { ParticlePortrait } = await import('.');

  const tree = (theme: Theme) => (
    <ThemeContext.Provider value={{ theme, toggleTheme: () => {} }}>
      <ParticlePortrait label={LABEL} />
    </ThemeContext.Provider>
  );
  const view = render(tree(initial));

  return {
    ...view,
    setTheme: (theme: Theme) => view.rerender(tree(theme)),
    img: () => screen.getByRole('img', { name: LABEL }),
    canvas: () => view.container.querySelector('canvas')!,
  };
};

const intersect = (isIntersecting: boolean) =>
  act(() => FakeIntersectionObserver.instances.at(-1)!.emit(isIntersecting));

const becomeIdle = () => act(() => vi.advanceTimersByTime(400));

const runFrame = () => {
  const pending = [...frames.entries()];

  context.arc.mockClear();
  pending.forEach(([id, callback]) => {
    frames.delete(id);
    callback(performance.now() + 16);
  });
};

const maskImage = () =>
  images.find((image) => image.src === '/portrait/light-480.webp');

const startParticles = async (theme: Theme = 'dark') => {
  const view = await renderPortrait(theme);

  intersect(true);
  becomeIdle();

  return view;
};

describe('ParticlePortrait markup', () => {
  it('names the portrait image with the label', async () => {
    const view = await renderPortrait('dark');

    expect(view.img()).toHaveAttribute('alt', LABEL);
  });

  it('hides the particle canvas and the shadow from assistive tech', async () => {
    const view = await renderPortrait('light');

    expect(view.canvas()).toHaveAttribute('aria-hidden', 'true');
    expect(
      view.container.querySelector('[style*="--shadow-shape"]'),
    ).toHaveAttribute('aria-hidden', 'true');
  });

  it('updates src, srcset and sizes when the theme switches', async () => {
    const view = await renderPortrait('dark');

    for (const theme of ['dark', 'light', 'dark'] as const) {
      view.setTheme(theme);

      expect(view.img()).toHaveAttribute('src', `/portrait/${theme}-800.webp`);
      expect(view.img()).toHaveAttribute(
        'srcset',
        `/portrait/${theme}-480.webp 480w, /portrait/${theme}-800.webp 800w`,
      );
      expect(view.img()).toHaveAttribute(
        'sizes',
        '(max-width: 639px) 80vw, 640px',
      );
    }
  });

  it('renders the shadow only in the light theme', async () => {
    const view = await renderPortrait('dark');
    const shadow = () =>
      view.container.querySelector<HTMLElement>('[style*="--shadow-shape"]');

    expect(shadow()).toBeNull();

    view.setTheme('light');

    expect(shadow()!.style.getPropertyValue('--shadow-shape')).toBe(
      'url(/portrait/light-480.webp)',
    );

    view.setTheme('dark');

    expect(shadow()).toBeNull();
  });
});

describe('portrait preloading', () => {
  it.each(['dark', 'light'] as const)(
    'preloadPortrait(%s) requests that theme with the img srcset and sizes',
    async (theme) => {
      const { preloadPortrait } = await import('./images');

      preloadPortrait(theme);

      expect(images).toContainEqual(
        expect.objectContaining({
          src: `/portrait/${theme}-800.webp`,
          srcset: `/portrait/${theme}-480.webp 480w, /portrait/${theme}-800.webp 800w`,
          sizes: '(max-width: 639px) 80vw, 640px',
        }),
      );
    },
  );

  it.each(['dark', 'light'] as const)(
    'index.html preloads the same %s portrait the app renders',
    async (theme) => {
      const { PORTRAIT, PORTRAIT_SIZES } = await import('./images');
      const script = new DOMParser()
        .parseFromString(indexHtml, 'text/html')
        .querySelector('head script')!.textContent!;

      localStorage.setItem('olga-portfolio-theme', theme);
      new Function(script)();

      const link = document.head.querySelector('link[rel="preload"]')!;

      expect(link).toHaveAttribute('href', PORTRAIT[theme].large);
      expect(link).toHaveAttribute('imagesrcset', PORTRAIT[theme].srcSet);
      expect(link).toHaveAttribute('imagesizes', PORTRAIT_SIZES);

      link.remove();
    },
  );
});

describe('particle animation', () => {
  it('keeps requesting frames while on screen', async () => {
    await startParticles();

    runFrame();

    expect(context.arc).toHaveBeenCalledTimes(420);
    expect(frames.size).toBe(1);
  });

  it('requests no frame when reduced motion is on at mount', async () => {
    media.set(REDUCED_QUERY, true);

    await startParticles();

    expect(lastFrameId).toBe(0);
  });

  it('pauses off screen and resumes on screen', async () => {
    await startParticles();

    intersect(false);

    expect(frames.size).toBe(0);

    intersect(true);

    expect(frames.size).toBe(1);
  });

  it.each([
    { device: 'phones', phone: true, count: 200, width: 150 },
    { device: 'larger screens', phone: false, count: 420, width: 200 },
  ])(
    'draws $count particles on $device with a capped pixel ratio',
    async ({ phone, count, width }) => {
      media.set(PHONE_QUERY, phone);

      const view = await startParticles();

      runFrame();

      expect(context.arc).toHaveBeenCalledTimes(count);
      expect(view.canvas().width).toBe(width);
      expect(view.canvas().height).toBe(width);
    },
  );

  it('waits for the mask before starting in the light theme', async () => {
    await startParticles('light');

    expect(frames.size).toBe(0);

    act(() => maskImage()!.settle('load'));

    expect(frames.size).toBe(1);

    runFrame();

    expect(context.drawImage).toHaveBeenCalledWith(maskImage(), 0, 0, 640, 640);
  });

  it('waits for page load and then idle time on the first start', async () => {
    const readyState = vi
      .spyOn(document, 'readyState', 'get')
      .mockReturnValue('loading');

    await renderPortrait('dark');
    intersect(true);
    act(() => vi.advanceTimersByTime(5000));

    expect(frames.size).toBe(0);

    readyState.mockReturnValue('complete');
    act(() => {
      window.dispatchEvent(new Event('load'));
      vi.advanceTimersByTime(399);
    });

    expect(frames.size).toBe(0);

    act(() => vi.advanceTimersByTime(1));

    expect(frames.size).toBe(1);
  });

  it('restarts without any delay on a later theme switch', async () => {
    const view = await startParticles('dark');

    view.setTheme('light');
    act(() => maskImage()!.settle('load'));
    view.setTheme('dark');
    intersect(true);

    expect(frames.size).toBe(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('particle cleanup', () => {
  it.each(['unmount', 'theme change'])(
    'cancels the frame and disconnects the observers on %s',
    async (action) => {
      const view = await startParticles();
      const [resize] = FakeResizeObserver.instances;
      const [visibility] = FakeIntersectionObserver.instances;
      const frameId = lastFrameId;

      if (action === 'unmount') {
        view.unmount();
      } else {
        view.setTheme('light');
      }

      expect(frames.has(frameId)).toBe(false);
      expect(resize.disconnect).toHaveBeenCalled();
      expect(visibility.disconnect).toHaveBeenCalled();
    },
  );

  it('cancels a pending idle callback on unmount', async () => {
    const cancelIdle = vi.fn();

    vi.stubGlobal(
      'requestIdleCallback',
      vi.fn(() => 7),
    );
    vi.stubGlobal('cancelIdleCallback', cancelIdle);

    const view = await renderPortrait('dark');

    view.unmount();

    expect(cancelIdle).toHaveBeenCalledWith(7);
  });

  it('clears the pending fallback timer on unmount', async () => {
    const view = await renderPortrait('dark');

    expect(vi.getTimerCount()).toBe(1);

    view.unmount();

    expect(vi.getTimerCount()).toBe(0);
  });

  it('ignores the page load event after unmount', async () => {
    vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');

    const view = await renderPortrait('dark');

    view.unmount();
    window.dispatchEvent(new Event('load'));

    expect(vi.getTimerCount()).toBe(0);
  });
});

describe('reported bugs', () => {
  it('stops the animation when reduced motion is turned on while running', async () => {
    await startParticles();

    expect(frames.size).toBe(1);

    act(() => media.set(REDUCED_QUERY, true));

    expect(frames.size).toBe(0);
  });

  it('starts the animation when reduced motion is turned off', async () => {
    media.set(REDUCED_QUERY, true);
    await startParticles();

    act(() => media.set(REDUCED_QUERY, false));

    expect(frames.size).toBe(1);
  });

  it('preloadPortrait(light) fetches the 480px mask on a large screen', async () => {
    const { preloadPortrait } = await import('./images');

    preloadPortrait('light');

    expect(images.map((image) => image.largeScreenUrl)).toContain(
      '/portrait/light-480.webp',
    );
  });

  it('restarts particles from cache after a dark to light switch on a large screen', async () => {
    const view = await startParticles('dark');
    const cached = new Set(images.map((image) => image.largeScreenUrl));
    const before = images.length;

    view.setTheme('light');
    intersect(true);

    act(() =>
      images
        .slice(before)
        .filter((image) => cached.has(image.largeScreenUrl))
        .forEach((image) => image.settle('load')),
    );

    expect(frames.size).toBe(1);
  });

  it('runs without the mask or warns when the mask fails to load', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    await startParticles('light');
    act(() => maskImage()!.settle('error'));

    expect(
      frames.size + warn.mock.calls.length + error.mock.calls.length,
      'pending frames + console warnings after the mask failed',
    ).toBeGreaterThan(0);
  });
});

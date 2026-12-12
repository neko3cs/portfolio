import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let intersectionCallback: IntersectionObserverCallback | undefined;
  let observedElements: Element[];

  beforeEach(async () => {
    intersectionCallback = undefined;
    observedElements = [];

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          intersectionCallback = callback;
        }
        observe(el: Element) {
          observedElements.push(el);
        }
        unobserve() {}
        disconnect() {}
      },
    );
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('neko3cs');
  });

  it('should stagger reveal delays for cards intersecting in the same batch', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(observedElements.length).toBeGreaterThan(2);

    const targets = observedElements.slice(0, 3) as HTMLElement[];
    intersectionCallback?.(
      targets.map(
        (target) =>
          ({
            isIntersecting: true,
            target,
          }) as unknown as IntersectionObserverEntry,
      ),
      {} as IntersectionObserver,
    );

    expect(targets[0].classList.contains('active')).toBe(true);
    expect(targets[0].style.getPropertyValue('--reveal-delay')).toBe('0ms');
    expect(targets[1].style.getPropertyValue('--reveal-delay')).toBe('90ms');
    expect(targets[2].style.getPropertyValue('--reveal-delay')).toBe('180ms');
  });

  it('should immediately reveal elements when prefers-reduced-motion is enabled', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const reveals = Array.from(compiled.querySelectorAll<HTMLElement>('.reveal'));
    expect(reveals.length).toBeGreaterThan(0);
    expect(reveals.every((el) => el.classList.contains('active'))).toBe(true);
  });

  it('should update hero scroll custom properties on initialization', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const hero = compiled.querySelector<HTMLElement>('#hero');
    expect(hero?.style.getPropertyValue('--hero-opacity')).toBe('1.000');
    expect(hero?.style.getPropertyValue('--hero-scale')).toBe('1.0000');
  });
});

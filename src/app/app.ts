import {
  Component,
  AfterViewInit,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Hero } from './features/hero/hero';
import { About } from './features/about/about';
import { Skills } from './features/skills/skills';
import { Products } from './features/products/products';
import { Blog } from './features/blog/blog';
import { Experience } from './features/experience/experience';
import { Contact } from './features/contact/contact';
import { Footer } from './features/footer/footer';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

@Component({
  selector: 'app-root',
  imports: [Hero, About, Skills, Products, Blog, Experience, Contact, Footer],
  template: `
    <main class="min-h-screen overflow-x-clip">
      <app-hero />
      <app-about />
      <app-skills />
      <app-products />
      <app-blog />
      <app-experience />
      <app-contact />
      <app-footer />
    </main>
  `,
  styles: [],
})
export class App implements AfterViewInit {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);

  ngAfterViewInit() {
    // SSR中には実行されないようにチェック
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    this.initRevealAnimation(prefersReducedMotion);

    if (!prefersReducedMotion) {
      this.initScrollEffects();
    }
  }

  private initRevealAnimation(prefersReducedMotion: boolean) {
    const revealElements = Array.from(
      this.el.nativeElement.querySelectorAll<HTMLElement>('.reveal'),
    );

    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add('active'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisible = entries
          .filter((entry) => entry.isIntersecting && !entry.target.classList.contains('active'))
          .map((entry) => entry.target as HTMLElement);

        newlyVisible.forEach((target, index) => {
          const delayMs = Math.min(index * 90, 360);
          target.style.setProperty('--reveal-delay', `${delayMs}ms`);
          target.classList.add('active');
          observer.unobserve(target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      },
    );

    revealElements.forEach((el) => observer.observe(el));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  private initScrollEffects() {
    const root = this.el.nativeElement;
    const heroEl = root.querySelector<HTMLElement>('#hero');
    const parallaxElements = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]'));

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const viewportHeight = window.innerHeight || 1;

      if (heroEl) {
        const heroHeight = heroEl.offsetHeight || viewportHeight;
        const progress = clamp(window.scrollY / Math.max(heroHeight * 0.72, 1), 0, 1);

        heroEl.style.setProperty('--hero-opacity', Math.max(0, 1 - progress * 1.15).toFixed(3));
        heroEl.style.setProperty('--hero-scale', (1 - progress * 0.08).toFixed(4));
        heroEl.style.setProperty('--hero-y', `${(-progress * 44).toFixed(1)}px`);
        heroEl.style.setProperty('--hero-icon-y', `${(-progress * 20).toFixed(1)}px`);
        heroEl.style.setProperty('--hero-icon-scale', (1 - progress * 0.06).toFixed(4));
      }

      const viewportCenter = viewportHeight / 2;
      for (const el of parallaxElements) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewportHeight + 120) {
          continue;
        }

        const speed = Number(el.dataset['parallax']) || 16;
        const elementCenter = rect.top + rect.height / 2;
        const maxDistance = viewportHeight / 2 + rect.height / 2;
        const progress = clamp((elementCenter - viewportCenter) / Math.max(maxDistance, 1), -1, 1);

        el.style.setProperty('--parallax-y', `${(progress * speed).toFixed(1)}px`);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    });
  }
}

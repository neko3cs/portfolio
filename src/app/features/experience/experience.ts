import { Component } from '@angular/core';
import { ExperienceItem } from './experience-item';

@Component({
  selector: 'app-experience',
  imports: [],
  template: `
    <section class="apple-section" id="experience">
      <h2 class="apple-heading-m mb-20 text-center reveal scroll-parallax" data-parallax="24">
        Experience.
      </h2>
      <ol class="timeline">
        @for (exp of experiences; track exp.period) {
          <li class="relative pb-8 md:pb-12 last:pb-0">
            <div class="apple-card reveal p-5 md:p-12">
              <p class="text-sm font-bold text-accent mb-2 tracking-widest uppercase">
                {{ exp.period }}
              </p>
              <h3 class="text-xl md:text-3xl font-bold mb-4 md:mb-6 tracking-tight">
                {{ exp.organization }}
              </h3>
              <p class="text-base md:text-xl leading-relaxed mb-6 md:mb-8 max-w-3xl">
                {{ exp.content }}
              </p>
              <div class="flex flex-wrap gap-2">
                @for (tech of exp.techStack; track tech) {
                  <span
                    class="px-3 py-1 bg-bg-base rounded-full text-xs font-semibold text-text-sub uppercase tracking-wider"
                  >
                    {{ tech }}
                  </span>
                }
              </div>
            </div>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    .timeline {
      --marker-y: 2rem;
      --gutter: clamp(1.5rem, 5vw, 2.75rem);
      padding-left: var(--gutter);
    }

    @media (min-width: 48rem) {
      .timeline {
        --marker-y: 3.75rem;
      }
    }

    li:not(:last-child)::before,
    li::after {
      content: '';
      position: absolute;
      left: calc(0.5rem - var(--gutter));
      top: var(--marker-y);
      translate: -50% 0;
    }

    li:not(:last-child)::before {
      width: 2px;
      height: 100%;
      background: var(--color-border);
    }

    li {
      --marker: #91bce7;
    }

    li:last-child {
      --marker: var(--color-accent);
    }

    li::after {
      width: 1rem;
      height: 1rem;
      translate: -50% -50%;
      border: 3px solid white;
      border-radius: 50%;
      background: var(--marker);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--marker) 20%, transparent);
    }
  `,
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      period: '2013.04 — 2017.03',
      organization: '某工業大学 情報学部',
      content:
        'コンピューターの基礎から、C++によるプログラミング、ネットワーク、UI/UX、CG、Webデザイン、ゲーム開発まで幅広く学ぶ。',
      techStack: [
        'C++',
        'OpenCV',
        'OpenGL',
        'Unity',
        'Maya',
        'Adobe',
        'Web Design',
        '分散人工知能',
      ],
    },
    {
      period: '2017.04 — 2019.03',
      organization: '企業1',
      content: '新卒で入社。実装とテストを担当。',
      techStack: ['C#', '.NET Framework', 'ASP.NET', 'AngularJS', 'SQL Server', 'Azure', 'VSS'],
    },
    {
      period: '2019.04 — PRESENT',
      organization: '企業2',
      content:
        'Twitter（現X）でのスカウトをきっかけに入社。要件定義から設計、実装、テスト、運用・保守までを担当。',
      techStack: [
        'C#',
        '.NET',
        'WPF',
        'ASP.NET Core',
        'SQL Server',
        'Windows Server',
        'PowerShell',
        'Azure',
        'AWS',
        'Git',
      ],
    },
  ];
}

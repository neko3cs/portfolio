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
      organization: '愛知工業大学 情報科学部メディア情報専攻',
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
      organization: '新卒で独立系SIerへ',
      content:
        '実装とテストを主担当。入社時から技術力に信頼があり、新規技術導入の検討やプロトタイプ開発を担当する。Xamarin.NETを用いたモバイルアプリ開発でAdobeソフトを契約する予算がなかったことからPowerPointで代用する機転を利かせ、高い顧客満足度を獲得する。自社とお客様共同開発のMFPメトリクスダッシュボードサイト開発にて、従来のMPAでは要件を満たせないと気づき、AngularJSの導入を上司に打診する。',
      techStack: [
        'C#',
        '.NET Framework',
        'Xamarin',
        'ASP.NET',
        'AngularJS',
        'SQL Server',
        'Azure',
        'VSS',
      ],
    },
    {
      period: '2019.04 — PRESENT',
      organization: 'スカウトをきっかけにメーカー系SIerへ',
      content:
        'Xでのスカウトをきっかけに転職。要件定義から設計、実装、テスト、運用・保守までを担当。主に金融業界大手顧客のオフィス業務システムにてDDDやクリーンアーキテクチャを経験する。次期アーキテクトとして設計や実装のPull Requestレビューや技術検討を経験中...。傍ら、プロジェクトマネージャーも少し経験。',
      techStack: [
        'C#',
        '.NET',
        'WPF',
        'ASP.NET Core',
        'Node.js',
        'React',
        'Next.js',
        'Express',
        'SQL Server',
        'Windows Server',
        'PowerShell',
        'Azure',
        'AWS',
        'Git',
        'DDD',
        'Clean Architecture',
        'ChatGPT Codex',
        'Claude Code',
        'GitHub Copilot',
      ],
    },
  ];
}

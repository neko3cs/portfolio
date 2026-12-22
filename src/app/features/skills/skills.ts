import { Component } from '@angular/core';
import { SkillCategory } from './skill-category';

@Component({
  selector: 'app-skills',
  imports: [],
  template: `
    <section class="apple-section" id="skills">
      <h2 class="apple-heading-m mb-20 text-center reveal scroll-parallax" data-parallax="24">
        Skills.
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        @for (category of skillCategories; track category.title) {
          <div
            class="apple-card p-5 md:p-8 flex flex-col items-center text-center group reveal scroll-parallax"
            [attr.data-parallax]="$index % 3 === 1 ? 20 : 12"
          >
            <h3
              class="text-xs uppercase tracking-[0.2em] font-bold text-text-sub mb-6 group-hover:text-accent transition-colors"
            >
              {{ category.title }}
            </h3>
            <ul class="space-y-2">
              @for (skill of category.skills; track skill) {
                <!-- 「/」の直後で折り返せるようにする（狭い画面で長い名前がはみ出さないように） -->
                <li class="text-lg font-semibold tracking-tight">
                  @for (part of skill.split('/'); track $index) {
                    <ng-container>{{ part }}{{ $last ? '' : '/' }}</ng-container>
                    @if (!$last) {
                      <wbr />
                    }
                  }
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: ``,
})
export class Skills {
  skillCategories: SkillCategory[] = [
    { title: 'Language', skills: ['TypeScript', 'C++', 'C#', 'Python', 'zsh', 'pwsh'] },
    {
      title: 'Framework',
      skills: ['Angular', 'React', 'Node.js', 'Vite', 'Vitest', '.NET', 'xUnit'],
    },
    { title: 'Database', skills: ['SQL Server', 'PostgreSQL', 'SQLite'] },
    {
      title: 'Tool',
      skills: [
        'git',
        'Docker',
        'pnpm',
        'NeoVim',
        'Visual Studio',
        'Visual Studio Code',
        'Make',
        'CMake',
        'uv',
      ],
    },
    { title: 'Cloud', skills: ['Azure', 'Google Cloud', 'Cloudflare'] },
    {
      title: 'AI',
      skills: [
        'Claude/Claude Code',
        'Gemini/Antigravity',
        'ChatGPT/Codex',
        'Grok/Grok Build',
        'GitHub Copilot',
      ],
    },
  ];
}

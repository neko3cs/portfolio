import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skills } from './skills';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('keeps skill names intact and allows wrapping immediately after each slash', () => {
    component.skillCategories = [{ title: 'AI', skills: ['ChatGPT/Codex', 'GitHub Copilot'] }];
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement;
    const [pair, single] = root.querySelectorAll('li');
    expect(pair.textContent).toBe('ChatGPT/Codex');
    expect(pair.querySelectorAll('wbr')).toHaveLength(1);
    const beforeBreak = document.createRange();
    beforeBreak.selectNodeContents(pair);
    beforeBreak.setEndBefore(pair.querySelector('wbr')!);
    expect(beforeBreak.toString()).toBe('ChatGPT/');
    expect(single.textContent).toBe('GitHub Copilot');
    expect(single.querySelector('wbr')).toBeNull();
  });
});

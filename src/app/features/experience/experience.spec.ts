import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Experience } from './experience';

describe('Experience', () => {
  let component: Experience;
  let fixture: ComponentFixture<Experience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experience],
    }).compileComponents();

    fixture = TestBed.createComponent(Experience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows education and employment in chronological order', () => {
    const root: HTMLElement = fixture.nativeElement;
    expect(
      Array.from(root.querySelectorAll('ol > li h3'), (heading) => heading.textContent?.trim()),
    ).toEqual([
      '愛知工業大学 情報科学部メディア情報専攻',
      '新卒で独立系SIerへ',
      'スカウトをきっかけにメーカー系SIerへ',
    ]);
  });
});

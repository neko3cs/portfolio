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

  it('renders each entry’s technology tags in the specified order', () => {
    const root: HTMLElement = fixture.nativeElement;
    const tags = Array.from(root.querySelectorAll('ol > li'), (entry) =>
      Array.from(entry.querySelectorAll('span'), (tag) => tag.textContent?.trim()),
    );
    expect(tags).toEqual(component.experiences.map((entry) => entry.techStack));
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

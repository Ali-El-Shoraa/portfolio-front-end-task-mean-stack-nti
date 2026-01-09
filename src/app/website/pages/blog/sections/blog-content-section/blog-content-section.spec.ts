import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogContentSection } from './blog-content-section';

describe('BlogContentSection', () => {
  let component: BlogContentSection;
  let fixture: ComponentFixture<BlogContentSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogContentSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogContentSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

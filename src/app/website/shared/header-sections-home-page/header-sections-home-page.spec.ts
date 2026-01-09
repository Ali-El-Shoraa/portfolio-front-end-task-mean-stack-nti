import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderSectionsHomePage } from './header-sections-home-page';

describe('HeaderSectionsHomePage', () => {
  let component: HeaderSectionsHomePage;
  let fixture: ComponentFixture<HeaderSectionsHomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSectionsHomePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderSectionsHomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

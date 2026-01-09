import { TestBed } from '@angular/core/testing';

import { SocialMediaAndAdressService } from './social-media-and-adress.service';

describe('SocialMediaAndAdressService', () => {
  let service: SocialMediaAndAdressService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocialMediaAndAdressService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

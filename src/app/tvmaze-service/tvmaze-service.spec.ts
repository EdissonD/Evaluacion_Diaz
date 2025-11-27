import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TvmazeService } from './tvmaze-service';

describe('TvmazeService', () => {
  let component: TvmazeService;
  let fixture: ComponentFixture<TvmazeService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TvmazeService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TvmazeService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

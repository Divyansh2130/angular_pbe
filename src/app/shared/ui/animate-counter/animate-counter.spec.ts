import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimateCounter } from './animate-counter';

describe('AnimateCounter', () => {
  let component: AnimateCounter;
  let fixture: ComponentFixture<AnimateCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimateCounter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnimateCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

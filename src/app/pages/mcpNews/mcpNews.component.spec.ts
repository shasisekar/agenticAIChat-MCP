import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MCPComponent } from './mcpNews.component';

describe('ChatComponent', () => {
  let component: MCPComponent;
  let fixture: ComponentFixture<MCPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MCPComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MCPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

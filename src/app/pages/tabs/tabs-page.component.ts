import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ChatComponent } from '../chat/chat.component';
import { MCPComponent } from '../mcpNews/mcpNews.component';

@Component({
  selector: 'app-tabs-page',
  standalone: true,
  imports: [CommonModule, MatTabsModule, MatIconModule, MatButtonModule,ChatComponent,MCPComponent],
  templateUrl: './tabs-page.component.html',
  styleUrls: ['./tabs-page.component.css']
})
export class TabsPageComponent {
  // You can track the selected index if you need to trigger logic on change
  chatComponent =ChatComponent;
  onTabChange(event: any) {
    console.log(`Switched to tab index: ${event.index}`);
  }

  nginit(){
    
  }
}
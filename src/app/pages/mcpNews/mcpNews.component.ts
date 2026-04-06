import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MCPClientService } from '../../aiservice/mcpClient.service';
import { iChat } from '../../interface/iChat';
import { HttpClientModule, HttpErrorResponse, HttpResponse } from '@angular/common/http';


@Component({
  selector: 'mcp-news',
  standalone: true,
  imports: [ReactiveFormsModule,HttpClientModule ],
  templateUrl: './mcpNews.component.html',
  styleUrl: './mcpNews.component.css'
})
export class MCPComponent implements OnInit{
  private router = inject(Router)
  private fb = inject(FormBuilder)

  private mcpClient_service = inject(MCPClientService)
  kannadaNews:any
  tamilNews:any
  chats=signal<iChat[]>([]);
  
  ngOnInit(){
    console.log("MCP News Component initialized");
    this.mcpClient_service.getKannadaNews().subscribe( {
      
      next: (message) => {
    // This block is only for successful responses (2xx status codes)
    console.log('Success:', message);
    this.kannadaNews = message;
  },
     error: (error: HttpErrorResponse) => {
    // This block is for error responses (e.g., 4xx or 5xx)
    console.error('An error occurred:', error.status);
    console.error('Error message:', error.error);
    this.kannadaNews = "Error in loading Kannada News";
     }
    });
  

    this.mcpClient_service.getTamilNews().subscribe( {
      
      next: (message) => {
    // This block is only for successful responses (2xx status codes)
    console.log('Success:', message);
    this.tamilNews = message;
  },
     error: (error: HttpErrorResponse) => {
    // This block is for error responses (e.g., 4xx or 5xx)
    console.error('An error occurred:', error.status);
    console.error('Error message:', error.error);
    this.tamilNews = "Error in loading Tamil News";
     }
    });
  }

}

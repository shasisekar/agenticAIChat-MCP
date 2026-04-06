import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ChatService } from '../../aiservice/chat.service';
import { iChat } from '../../interface/iChat';
import { HttpClientModule, HttpResponse } from '@angular/common/http';


@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [ReactiveFormsModule,HttpClientModule ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent {
  private router = inject(Router)
  private fb = inject(FormBuilder)

  private chat_service = inject(ChatService)
  chats=signal<iChat[]>([]);
  messages:any;
  chatForm! : FormGroup
  chatSwitch :boolean = false;
  fileuploaded:boolean = false;
  
  constructor(){
    this.chatForm = this.fb.group({
      chat_message :['',Validators.required]});
      effect(()=>{
        this.displayMesages()
      })
  }
  onSubmit(){

    const chatMessage = this.chatForm.value.chat_message;
    console.log(chatMessage);
//this.apiService.sendData(payload).subscribe({
    this.chat_service.chatMessage(chatMessage,this.chatSwitch,this.fileuploaded).subscribe((message) => {
      console.log("server response");
      console.log(message);
      this.messages = message;
      this.displayMesages();    
    });
    this.chatForm.reset;

  }

  displayMesages(){
    this.chats.set(this.messages);
    this.chatForm.reset;

  }

  startChat():void{
    
    this.chatSwitch=true;
    console.log(this.chatSwitch)
  }

  stopChat(){
    this.chatSwitch=false;
  }

  forgetFile(){
    this.fileuploaded = false;
  }
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0]; // Get the first selected file
  }
   selectedFile: File | null = null; // Holds the selected file
    onUpload() {
    if (this.selectedFile) {
      this.chat_service.onUploadFile(this.selectedFile).subscribe((response:HttpResponse<any>) => {
        console.log("Response received ..." +response.status);
        if(response.status==200){
        this.fileuploaded = true;
        }
      })
    }
  }
}

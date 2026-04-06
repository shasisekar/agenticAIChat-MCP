import { Injectable, signal } from '@angular/core';
import { iChat } from '../interface/iChat';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MCPClientService {

   private baseApiUrl = 'http://localhost:8070/'; // Example API

private chatData:any=[
          {
          conversationId:"007",
          messageSender:"user",
          chatMessage:"Hi, My Name is Shasi"
        },
        {
          conversationId:"007",
          messageSender:"analyst",
          chatMessage:"Hi Shasi, how can I help you"
        },
        {
          conversationId:"007",
          messageSender:"user",
          chatMessage:"what is my name"
        },
        {
          conversationId:"007",
          messageSender:"analyst",
          chatMessage:"Your name is Shasi"
        }
      ] ;
  constructor(private http: HttpClient) { 
    
  }
  kanandaNewsResponse:any;
  tamilNewsResponse:any;
  getKannadaNews(): Observable<any>{
    var apiParameter = "kannadaNews?language=kannada";  
     
      try{
       this.kanandaNewsResponse = this.http.get(this.baseApiUrl+apiParameter);// changed this to text for testing. this needs to be converted as JSON 
      }catch(e){
       console.log("kanandaNewsResponse \n"+this.kanandaNewsResponse+"\n");
        this.kanandaNewsResponse = "Error in loading Kannada News";
      }
    return this.kanandaNewsResponse;
  }

  getTamilNews(): Observable<any>{
    var apiParameter = "tamilNews?language=tamil";  
   try{
       this.tamilNewsResponse = this.http.get(this.baseApiUrl+apiParameter);// changed this to text for testing. this needs to be converted as JSON 
      console.log("tamilNewsResponse is successfull\n"+this.tamilNewsResponse+"\n");
      }catch(e){
       console.log("tamilNewsResponse \n"+this.tamilNewsResponse+"\n");
        this.tamilNewsResponse = "Error in loading Tamil News";
      }
    return this.tamilNewsResponse;
  }

}

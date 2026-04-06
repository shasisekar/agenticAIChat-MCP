import { Injectable, signal } from '@angular/core';
import { iChat } from '../interface/iChat';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

   private baseApiUrl = 'http://localhost:8082/'; // Example API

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
 
  chatMessage(chatMessage:string,startChat:boolean,fileuploaded:boolean): Observable<any>{
    var apiParameter = "getInfoDetails?userQuery=";  
    if(startChat){
      apiParameter = "customerChat?userChat=";
      }else if(fileuploaded){
      apiParameter = "retrive?userQuery=";
      }
  //      try{
      console.log("Chat message to be sent to the server...." + chatMessage);
        
    var apiUrl = this.baseApiUrl+apiParameter;
    console.log("request sent to server.." +apiUrl+chatMessage);
    return this.http.get(apiUrl+chatMessage);// changed this to text for testing. this needs to be converted as JSON 
      //     }catch(error){
    //   console.log("error")
    // }
      // return serverResponse;

  //}

 
};

 onUploadFile(uploadedFile:File) : Observable<any> {
    var apiParameter = "uploadFile";
    var apiUrl = this.baseApiUrl+apiParameter;

    var formData = new FormData();
      formData.append('file', uploadedFile, uploadedFile.name);
      console.log("Form Data \n " + FormData);
console.log("API url \n " + apiUrl);
    return this.http.post(apiUrl, formData,{ observe: 'response' });
}
}

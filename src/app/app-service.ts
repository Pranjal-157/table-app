import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppService {

  tableData = [
    { id: 1, name: 'Pranjal', skills: 'Angular', experience: 3, hired: 'Applied' },
    { id: 2, name: 'Sumit', skills: 'Java', experience: 1, hired: 'Interviewing ' },
    { id: 3, name: 'Prakash', skills: 'JavaScript', experience: 0, hired: 'Hired ' },
    { id: 4, name: 'Nrendra', skills: 'GoLang', experience: 4, hired: 'Applied' },
    { id: 5, name: 'Kalam', skills: 'React', experience: 5, hired: 'Rejected ' },
    { id: 6, name: 'Piyush', skills: 'HTML', experience: 1, hired: 'Hired' },
    { id: 7, name: 'Sushil', skills: 'CSS', experience: 7, hired: 'Applied' },
    { id: 8, name: 'Richard', skills: 'TypeScript', experience: 8, hired: 'Interviewing' },
    { id: 9, name: 'Tushar', skills: 'Docker', experience: 9, hired: 'Hired' },
    { id: 10, name: 'Trump', skills: 'Python', experience: 10, hired: 'Rejected ' },
    { id: 11, name: 'Nirmala', skills: 'Figma', experience: 6, hired: 'Interviewing' },
    { id: 12, name: 'Ajay', skills: 'NextJS', experience: 4, hired: 'Applied' },
    { id: 13, name: 'Sakshi', skills: 'PHP', experience: 3, hired: 'Hired' },
    { id: 14, name: 'Kamla', skills: 'Dot Net', experience: 5, hired: 'Rejected' },
    { id: 15, name: 'Praveen', skills: 'Django', experience: 3, hired: 'Applied' },
    { id: 16, name: 'Manish', skills: 'Flutter', experience: 2, hired: 'Applied' },
    { id: 17, name: 'Brijesh', skills: 'C++', experience: 8, hired: 'Applied' },
    { id: 18, name: 'Ankil', skills: 'C#', experience: 12, hired: 'Interviewing' },
    { id: 19, name: 'Aman', skills: 'Flexbox', experience: 4, hired: 'Rejected' },
    { id: 20, name: 'Pratyush', skills: 'Postman', experience: 8, hired: 'Applied' }
  ]

  getData(){
    return of(this.tableData);
  }
  
}

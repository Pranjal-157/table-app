import { Component, OnInit } from '@angular/core';
import { AppService } from '../app-service';

@Component({
  selector: 'app-table',
  standalone: false,
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table implements OnInit {

  page: number = 1;
  input_name: string = '';
  input_skills: string = '';
  input_experience: string = '';
  input_hired: string = '';
  tableData: any;

  constructor(private appService: AppService) {}

  ngOnInit(): void { 
    this.appService.getData().subscribe((data)=>{
      this.tableData= data;
    });
  }

}

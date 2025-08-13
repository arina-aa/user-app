import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './user';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  filter: 'active' | 'inactive' | 'all' = 'all';

  searchUser = '';
  selectedUser: any = null;

  allUsers = [
    {id: 1, name: 'Alice', email: 'alice@com', active: true},
    {id: 2, name: 'Alex', email: 'alex@com', active: false},
    {id: 3, name: 'Kate', email: 'kate@com', active: false},
    {id: 4, name: 'Andrey', email: 'andrey@com', active: true},
    {id: 5, name: 'Max', email: 'max@com', active: true}
  ]

  get users() {
    let filtred = this.allUsers;

    if (this.searchUser) {
      const term = this.searchUser.trim().toLowerCase();
      filtred = filtred.filter(user =>
        user.name.toLowerCase().startsWith(term)
      );
    }

    if (this.filter === 'active') {
      filtred = filtred.filter(user => user.active);
    } else if (this.filter === 'inactive') {
      filtred = filtred.filter(user => !user.active);
    }

    return filtred
  }

  onSearch(value: string | undefined) {
    this.searchUser = value ?? ''; 
  }

  cleanSearch() {
    this.searchUser = '';
  }

  showEmailMap = new Map<number, boolean>();

  onSelect(user: any) {
    const current = this.showEmailMap.get(user.id) || false;
    this.showEmailMap.set(user.id, !current)
  }
}

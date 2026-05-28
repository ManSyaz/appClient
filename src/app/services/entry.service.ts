import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Entry, CreateEntryRequest } from '../models/entry.model';

@Injectable({ providedIn: 'root' })
export class EntryService {

  private apiUrl = 'http://localhost:5012/api/entries';

  constructor(private http: HttpClient) {}

  getMyEntries(): Observable<Entry[]> {
    return this.http.get<Entry[]>(this.apiUrl);
  }

  createEntry(request: CreateEntryRequest): Observable<any> {
    return this.http.post(this.apiUrl, request);
  }

  deleteEntry(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getAllEntries(): Observable<Entry[]> {
    return this.http.get<Entry[]>(`${this.apiUrl}/all`);
  }
}
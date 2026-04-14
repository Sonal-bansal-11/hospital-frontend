import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Appointment {
  id: number;
  appointmentDate: string | Date;
  status: string;
  patientId: number;
  patientName?: string;
  doctorId: number;
  doctorName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private http = inject(HttpClient);
  
  private apiUrl = 'https://localhost:7087/api/appointments';

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.apiUrl);
  }

  bookAppointment(appointment: { appointmentDate: string | Date, patientId: number, doctorId: number }): Observable<any> {
    return this.http.post(this.apiUrl, appointment);
  }

  updateAppointment(id: number, updateData: { appointmentDate: string | Date, status: string }): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, updateData);
  }

  cancelAppointment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
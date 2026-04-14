import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService, Patient } from '../../services/patient';
import { DoctorService, Doctor } from '../../services/doctor';
import { AppointmentService, Appointment } from '../../services/appointment';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  // Inject Services
  private patientService = inject(PatientService);
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);
  public authService = inject(AuthService);

  // Tab State Signal
  activeTab = signal<'patients' | 'doctors' | 'appointments'>('patients');

  // Data State Signals
  patients = signal<Patient[]>([]);
  doctors = signal<Doctor[]>([]);
  appointments = signal<Appointment[]>([]);

  // --- PATIENT FORM STATE ---
  isEditingPatient = signal<boolean>(false);
  currentPatientId = signal<number | null>(null);
  patientForm = { name: '', age: null as number | null, gender: '', contactNumber: '', medicalHistory: '' };

  // --- DOCTOR FORM STATE ---
  doctorForm = { name: '', specialization: '', contactNumber: '' };

  // --- APPOINTMENT FORM STATE ---
  appointmentForm = { appointmentDate: '', patientId: null as number | null, doctorId: null as number | null };

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData() {
    this.patientService.getPatients().subscribe(data => this.patients.set(data));
    this.doctorService.getDoctors().subscribe(data => this.doctors.set(data));
    this.appointmentService.getAppointments().subscribe(data => this.appointments.set(data));
  }

  switchTab(tab: 'patients' | 'doctors' | 'appointments') {
    this.activeTab.set(tab);
  }

  logout() {
    this.authService.logout();
  }

  // ==========================================
  // PATIENT METHODS
  // ==========================================
  submitPatient() {
    if (this.isEditingPatient() && this.currentPatientId() !== null) {
      this.patientService.updatePatient(this.currentPatientId()!, this.patientForm as any).subscribe(() => {
        this.loadAllData(); this.resetPatientForm();
      });
    } else {
      this.patientService.addPatient(this.patientForm as any).subscribe(() => {
        this.loadAllData(); this.resetPatientForm();
      });
    }
  }

  editPatient(patient: Patient) {
    this.isEditingPatient.set(true);
    this.currentPatientId.set(patient.id);
    this.patientForm = { ...patient };
  }

  deletePatient(id: number) {
    if (confirm('Delete this patient?')) {
      this.patientService.deletePatient(id).subscribe(() => this.loadAllData());
    }
  }

  resetPatientForm() {
    this.isEditingPatient.set(false);
    this.currentPatientId.set(null);
    this.patientForm = { name: '', age: null, gender: '', contactNumber: '', medicalHistory: '' };
  }

  // ==========================================
  // DOCTOR METHODS
  // ==========================================
  submitDoctor() {
    this.doctorService.addDoctor(this.doctorForm as any).subscribe(() => {
      this.loadAllData();
      this.doctorForm = { name: '', specialization: '', contactNumber: '' };
    });
  }

  deleteDoctor(id: number) {
    if (confirm('Delete this doctor?')) {
      this.doctorService.deleteDoctor(id).subscribe(() => this.loadAllData());
    }
  }

  // ==========================================
  // APPOINTMENT METHODS
  // ==========================================
  submitAppointment() {
    this.appointmentService.bookAppointment(this.appointmentForm as any).subscribe(() => {
      this.loadAllData();
      this.appointmentForm = { appointmentDate: '', patientId: null, doctorId: null };
    });
  }

  cancelAppointment(id: number) {
    if (confirm('Cancel this appointment?')) {
      this.appointmentService.cancelAppointment(id).subscribe(() => this.loadAllData());
    }
  }
}
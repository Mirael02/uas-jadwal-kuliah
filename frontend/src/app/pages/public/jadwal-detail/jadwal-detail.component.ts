
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';

import {
  JadwalService,
  ProdiScheduleData
} from '../../../services/jadwal.service';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-jadwal-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './jadwal-detail.component.html',
  styleUrls: ['./jadwal-detail.component.css'],
})
export class JadwalDetailComponent implements OnInit {
  prodi: ProdiScheduleData | null = null;
  activeKelas = '';
  searchQuery = '';
  isDropdownOpen = false;

  days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  currentDay = '';
  currentTime = '';

  constructor(
    private route: ActivatedRoute,
    private jadwalService: JadwalService,
    private titleService: Title,
  ) {}

  ngOnInit(): void {
    const now = new Date();

    const dayNames = [
      'Minggu', 'Senin', 'Selasa',
      'Rabu', 'Kamis', 'Jumat', 'Sabtu'
    ];

    this.currentDay = dayNames[now.getDay()];

    this.currentTime =
      `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    this.route.params.subscribe(params => {
      this.prodi =
        this.jadwalService.getProdiById(params['id']) || null;

      if (this.prodi?.kelasSchedules.length) {
        this.activeKelas =
          this.prodi.kelasSchedules[0].kelas;
      }

      if (this.prodi) {
        this.titleService.setTitle(
          `Jadwal Kuliah - ${this.prodi.fullName}`
        );
      }
    });
  }

  getProdiAbbreviation(fullName: string): string {
    const name = fullName.toLowerCase();

    if (name.includes('teknologi informasi')) return 'TI';

    if (
      name.includes('teknologi rekayasa otomotif') ||
      name.includes('otomotif')
    ) return 'TRO';

    if (name.includes('teknik sipil')) return 'TS';

    if (name.includes('akuntansi')) return 'AK';

    return 'Prodi';
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectKelas(kelas: string): void {
    this.activeKelas = kelas;
    this.isDropdownOpen = false;
  }

  get activeSchedule() {
    return this.prodi?.kelasSchedules.find(
      k => k.kelas === this.activeKelas
    );
  }

  get filteredJadwal() {
    if (!this.activeSchedule) return [];

    if (!this.searchQuery.trim()) {
      return this.activeSchedule.jadwal;
    }

    const q = this.searchQuery.toLowerCase();

    return this.activeSchedule.jadwal.filter(
      j =>
        j.mataKuliah.toLowerCase().includes(q) ||
        j.dosen.toLowerCase().includes(q)
    );
  }

  // JAM OTOMATIS BERDASARKAN JADWAL KELAS
  get timeSlots(): string[] {
    const jadwal = this.filteredJadwal;

    const slots = jadwal.map(j =>
      `${j.jamMulai} - ${j.jamSelesai}`
    );

    return [...new Set(slots)].sort((a, b) =>
      a.localeCompare(b)
    );
  }

  getScheduleForDayAndTime(day: string, timeSlot: string) {
    const [start] = timeSlot.split(' - ');

    return this.filteredJadwal.find(
      j => j.hari === day && j.jamMulai === start
    );
  }

  getDaySchedule(day: string) {
    return this.filteredJadwal.filter(
      j => j.hari === day
    );
  }

  isCurrentSlot(day: string, timeSlot: string): boolean {
    if (day !== this.currentDay) return false;

    const [start, end] = timeSlot.split(' - ');

    return this.currentTime >= start && this.currentTime <= end;
  }

  // MEMBUAT PDF JADWAL
  private buatPDF(): jsPDF | null {
    if (!this.prodi) return null;

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const prodiAbbr = this.getProdiAbbreviation(
      this.prodi.fullName
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.setTextColor(5, 29, 71);

    doc.text(
      `JADWAL PERKULIAHAN KELAS ${this.activeKelas}`,
      14,
      15
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(70, 70, 70);

    doc.text(this.prodi.fullName, 14, 22);

    doc.text(
      `${this.prodi.semester} | TA ${this.prodi.tahunAkademik} | ${prodiAbbr}`,
      14,
      28
    );

    const body = this.days.map(day => {
      const row: string[] = [day];

      this.timeSlots.forEach(time => {
        const item = this.getScheduleForDayAndTime(day, time);

        row.push(
          item
            ? `${item.mataKuliah}\n${item.dosen}\n${item.ruangan}`
            : '-'
        );
      });

      return row;
    });

    autoTable(doc, {
      startY: 34,
      head: [[
        'Hari/Jam',
        ...this.timeSlots
      ]],
      body,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7,
        cellPadding: 3,
        valign: 'middle',
        halign: 'center',
        overflow: 'linebreak',
        lineColor: [190, 198, 210],
        lineWidth: 0.2
      },
      headStyles: {
        fillColor: [5, 29, 71],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      columnStyles: {
        0: {
          cellWidth: 22,
          fontStyle: 'bold'
        }
      },
      didParseCell: data => {
        if (
          data.section === 'body' &&
          data.column.index === 0
        ) {
          data.cell.styles.fillColor = [240, 243, 248];
          data.cell.styles.textColor = [5, 29, 71];
        }
      },
      margin: {
        left: 14,
        right: 14
      }
    });

    return doc;
  }

  // UNDUH PDF
  unduhPDF(): void {
    if (!this.prodi) return;

    if (this.filteredJadwal.length === 0) {
      alert('Belum ada jadwal untuk diunduh.');
      return;
    }

    const doc = this.buatPDF();

    if (!doc) return;

    const prodiAbbr = this.getProdiAbbreviation(
      this.prodi.fullName
    );

    const safeName =
      `Jadwal-${prodiAbbr}-${this.activeKelas}-${this.prodi.tahunAkademik.replace('/', '-')}`;

    doc.save(`${safeName}.pdf`);
  }

  // CETAK PDF
  printJadwal(): void {
    if (!this.prodi) return;

    if (this.filteredJadwal.length === 0) {
      alert('Belum ada jadwal untuk dicetak.');
      return;
    }

    const doc = this.buatPDF();

    if (!doc) return;

    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);

    const pdfWindow = window.open(pdfUrl, '_blank');

    if (!pdfWindow) {
      URL.revokeObjectURL(pdfUrl);
      alert('Izinkan pop-up browser untuk membuka PDF.');
      return;
    }

    pdfWindow.addEventListener('load', () => {
      pdfWindow.focus();
      pdfWindow.print();
    });
  }
}

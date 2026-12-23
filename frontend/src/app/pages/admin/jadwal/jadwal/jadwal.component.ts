
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  JadwalService,
  JadwalItem
} from '../../../../services/jadwal.service';

import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

type JadwalRow = JadwalItem & {
  prodiId: string;
  prodiName: string;
  kelas: string;
  waktu: string;
  matkul: string;
  sks: string;
  ruang: string;
  status: 'Pending' | 'Approved' | 'Rejected';
};

@Component({
  selector: 'app-jadwal-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jadwal.component.html',
  styleUrl: './jadwal.component.css',
})
export class JadwalComponent {

  searchTerm = '';

  // ID harus sama dengan ID di JadwalService
  selectedProdi = 'teknologi-informasi';

  selectedKelas = '';
  showModal = false;
  editId: number | null = null;

  kelasList: string[] = [];

  form = {
    prodiId: 'teknologi-informasi',
    kelas: '1A',
    hari: 'Senin',
    waktuMulai: '07:00',
    waktuSelesai: '08:40',
    matkul: '',
    sks: '3 SKS',
    dosen: '',
    ruang: '',
    status: 'Pending' as 'Pending' | 'Approved' | 'Rejected',
  };

  constructor(private jadwalService: JadwalService) {
    this.updateKelasList();
    this.form.kelas = this.kelasList[0] || '1A';
  }

  get prodiList() {
    return this.jadwalService.getAllProdi();
  }

  get data(): JadwalRow[] {
    const rows: JadwalRow[] = [];

    for (const prodi of this.prodiList) {
      if (prodi.id !== this.selectedProdi) continue;

      for (const kelas of prodi.kelasSchedules) {
        for (const item of kelas.jadwal) {
          rows.push({
            ...item,
            prodiId: prodi.id,
            prodiName: prodi.name,
            kelas: kelas.kelas,
            waktu: `${item.jamMulai} - ${item.jamSelesai}`,
            matkul: item.mataKuliah,
            sks: '3 SKS',
            ruang: item.ruangan,
            status: 'Approved',
          });
        }
      }
    }

    return rows.filter(row => {
      const cocokKelas =
        !this.selectedKelas ||
        row.kelas === this.selectedKelas;

      const q = this.searchTerm.toLowerCase();

      const cocokCari =
        row.matkul.toLowerCase().includes(q) ||
        row.dosen.toLowerCase().includes(q);

      return cocokKelas && cocokCari;
    });
  }

  updateKelasList(): void {
    const prodi = this.jadwalService.getProdiById(
      this.selectedProdi
    );

    this.kelasList =
      prodi?.kelasSchedules.map(k => k.kelas) || [];

    this.selectedKelas = '';
  }

  onProdiChange(): void {
    this.form.prodiId = this.selectedProdi;

    this.updateKelasList();

    this.form.kelas = this.kelasList[0] || '1A';
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';

      case 'Approved':
        return 'bg-green-100 text-green-700';

      case 'Rejected':
        return 'bg-red-100 text-red-700';

      default:
        return 'bg-slate-100 text-slate-700';
    }
  }

  openAddModal(): void {
    this.editId = null;

    this.form = {
      prodiId: this.selectedProdi,
      kelas: this.kelasList[0] || '1A',
      hari: 'Senin',
      waktuMulai: '07:00',
      waktuSelesai: '08:40',
      matkul: '',
      sks: '3 SKS',
      dosen: '',
      ruang: '',
      status: 'Pending',
    };

    this.showModal = true;
  }

  editJadwal(row: JadwalRow): void {
    this.selectedProdi = row.prodiId;

    this.updateKelasList();

    this.editId = row.id;

    this.form = {
      prodiId: row.prodiId,
      kelas: row.kelas,
      hari: row.hari,
      waktuMulai: row.jamMulai,
      waktuSelesai: row.jamSelesai,
      matkul: row.matkul,
      sks: row.sks,
      dosen: row.dosen,
      ruang: row.ruang,
      status: row.status,
    };

    this.showModal = true;
  }

  simpanJadwal(): void {
    if (
      !this.form.matkul.trim() ||
      !this.form.dosen.trim() ||
      !this.form.ruang.trim()
    ) {
      alert('Lengkapi mata kuliah, dosen, dan ruangan.');
      return;
    }

    const jadwal: JadwalItem = {
      id: this.editId ?? Date.now(),
      hari: this.form.hari,
      jamMulai: this.form.waktuMulai,
      jamSelesai: this.form.waktuSelesai,
      mataKuliah: this.form.matkul,
      dosen: this.form.dosen,
      ruangan: this.form.ruang,
      color: 'bg-blue-600',
    };

    if (this.editId !== null) {
      this.jadwalService.editJadwal(
        this.form.prodiId,
        this.form.kelas,
        this.editId,
        jadwal
      );
    } else {
      this.jadwalService.tambahJadwal(
        this.form.prodiId,
        this.form.kelas,
        jadwal
      );
    }

    this.closeModal();
  }

  hapusJadwal(row: JadwalRow): void {
    if (!confirm(`Hapus jadwal ${row.matkul} kelas ${row.kelas}?`)) {
      return;
    }

    this.jadwalService.hapusJadwal(
      row.prodiId,
      row.kelas,
      row.id
    );
  }

  closeModal(): void {
    this.showModal = false;
  }

  unduhExcel(): void {
    const rows = this.data.map((row, index) => ({
      No: index + 1,
      Prodi: row.prodiName,
      Kelas: row.kelas,
      Hari: row.hari,
      'Jam Mulai': row.jamMulai,
      'Jam Selesai': row.jamSelesai,
      'Mata Kuliah': row.matkul,
      Dosen: row.dosen,
      Ruangan: row.ruang,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Jadwal Kuliah'
    );

    XLSX.writeFile(
      workbook,
      `Jadwal-${this.selectedProdi.toUpperCase()}.xlsx`
    );
  }

  private buatPDF(): jsPDF {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const prodi = this.prodiList.find(
      item => item.id === this.selectedProdi
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);

    doc.text(
      `JADWAL KULIAH ${prodi?.name ?? ''}`.toUpperCase(),
      14,
      15
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    doc.text(
      `Kelas: ${this.selectedKelas || 'Semua Kelas'}`,
      14,
      22
    );

    autoTable(doc, {
      startY: 28,
      head: [[
        'No',
        'Kelas',
        'Hari',
        'Waktu',
        'Mata Kuliah',
        'Dosen',
        'Ruangan'
      ]],
      body: this.data.map((row, index) => [
        index + 1,
        row.kelas,
        row.hari,
        row.waktu,
        row.matkul,
        row.dosen,
        row.ruang
      ]),
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 9,
        cellPadding: 4,
        halign: 'center',
        valign: 'middle'
      },
      headStyles: {
        fillColor: [5, 29, 71],
        textColor: 255,
        fontStyle: 'bold'
      },
      columnStyles: {
        4: { cellWidth: 65 },
        5: { cellWidth: 55 }
      },
      margin: {
        left: 14,
        right: 14
      }
    });

    return doc;
  }

  unduhPDF(): void {
    if (this.data.length === 0) {
      alert('Belum ada jadwal untuk diunduh.');
      return;
    }

    const doc = this.buatPDF();

    doc.save(
      `Jadwal-${this.selectedProdi.toUpperCase()}.pdf`
    );
  }

  cetakJadwal(): void {
    if (this.data.length === 0) {
      alert('Belum ada jadwal untuk dicetak.');
      return;
    }

    const doc = this.buatPDF();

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

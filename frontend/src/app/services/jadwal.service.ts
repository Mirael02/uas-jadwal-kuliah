
import { Injectable } from '@angular/core';

export interface JadwalItem {
  id: number;
  hari: string;
  jamMulai: string;
  jamSelesai: string;
  mataKuliah: string;
  dosen: string;
  ruangan: string;
  color: string;
}

export interface KelasSchedule {
  kelas: string;
  jadwal: JadwalItem[];
}

export interface ProdiScheduleData {
  id: string;
  name: string;
  fullName: string;
  image: string;
  semester: string;
  tahunAkademik: string;
  kelasCount: number;
  kelasSchedules: KelasSchedule[];
}

@Injectable({
  providedIn: 'root'
})
export class JadwalService {

  private readonly STORAGE_KEY = 'jadwal-kuliah-data';

  private prodiList: ProdiScheduleData[] = [
    {
      id: 'teknologi-informasi',
      name: 'TI',
      fullName: 'D-III Teknologi Informasi',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
      semester: 'Semester Ganjil',
      tahunAkademik: 'TA 2025/2026',
      kelasCount: 3,
      kelasSchedules: [
        {
          kelas: '1A',
          jadwal: [
            {
              id: 1,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Algoritma',
              dosen: '',
              ruangan: '',
              color: 'bg-amber-400'
            },
            {
              id: 2,
              hari: 'Senin',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Desain Grafis',
              dosen: '',
              ruangan: '',
              color: 'bg-orange-400'
            },
            {
              id: 3,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Agama',
              dosen: '',
              ruangan: '',
              color: 'bg-emerald-500'
            },
            {
              id: 4,
              hari: 'Selasa',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Praktikum Desain',
              dosen: '',
              ruangan: '',
              color: 'bg-blue-500'
            },
            {
              id: 5,
              hari: 'Rabu',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Bahasa Inggris',
              dosen: '',
              ruangan: '',
              color: 'bg-cyan-500'
            },
            {
              id: 6,
              hari: 'Rabu',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Pancasila',
              dosen: '',
              ruangan: '',
              color: 'bg-orange-500'
            },
            {
              id: 7,
              hari: 'Rabu',
              jamMulai: '10:20',
              jamSelesai: '12:00',
              mataKuliah: 'K3',
              dosen: '',
              ruangan: '',
              color: 'bg-rose-500'
            },
            {
              id: 8,
              hari: 'Kamis',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Alpro Lanjut',
              dosen: '',
              ruangan: '',
              color: 'bg-blue-600'
            },
            {
              id: 9,
              hari: 'Kamis',
              jamMulai: '10:20',
              jamSelesai: '12:00',
              mataKuliah: 'MATDAS',
              dosen: '',
              ruangan: '',
              color: 'bg-pink-500'
            }
          ]
        },
        {
          kelas: '1B',
          jadwal: []
        },
        {
          kelas: '1C',
          jadwal: [
            {
              id: 10,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Desain Grafis',
              dosen: '',
              ruangan: '',
              color: 'bg-orange-400'
            },
            {
              id: 11,
              hari: 'Senin',
              jamMulai: '10:20',
              jamSelesai: '12:00',
              mataKuliah: 'Agama',
              dosen: '',
              ruangan: '',
              color: 'bg-emerald-500'
            },
            {
              id: 12,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'K3',
              dosen: '',
              ruangan: '',
              color: 'bg-rose-500'
            },
            {
              id: 13,
              hari: 'Selasa',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Algoritma',
              dosen: '',
              ruangan: '',
              color: 'bg-purple-500'
            },
            {
              id: 14,
              hari: 'Rabu',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Bahasa Inggris',
              dosen: '',
              ruangan: '',
              color: 'bg-cyan-500'
            },
            {
              id: 15,
              hari: 'Rabu',
              jamMulai: '12:00',
              jamSelesai: '13:40',
              mataKuliah: 'Pancasila',
              dosen: '',
              ruangan: '',
              color: 'bg-orange-500'
            },
            {
              id: 16,
              hari: 'Kamis',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Praktikum Desain',
              dosen: '',
              ruangan: '',
              color: 'bg-blue-500'
            },
            {
              id: 17,
              hari: 'Jumat',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'MATDAS',
              dosen: '',
              ruangan: '',
              color: 'bg-pink-500'
            }
          ]
        }
      ]
    },
    {
      id: 'teknik-sipil',
      name: 'TS',
      fullName: 'D-III Teknik Sipil',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e',
      semester: 'Semester Ganjil',
      tahunAkademik: 'TA 2025/2026',
      kelasCount: 2,
      kelasSchedules: [
        {
          kelas: '1A',
          jadwal: [
            {
              id: 18,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Mekanika Teknik',
              dosen: '',
              ruangan: '',
              color: 'bg-blue-500'
            },
            {
              id: 19,
              hari: 'Senin',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Gambar Teknik',
              dosen: '',
              ruangan: '',
              color: 'bg-emerald-500'
            },
            {
              id: 20,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Fisika',
              dosen: '',
              ruangan: '',
              color: 'bg-purple-500'
            }
          ]
        },
        {
          kelas: '1B',
          jadwal: [
            {
              id: 21,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Gambar Teknik',
              dosen: '',
              ruangan: '',
              color: 'bg-emerald-500'
            },
            {
              id: 22,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Mekanika Teknik',
              dosen: '',
              ruangan: '',
              color: 'bg-blue-500'
            }
          ]
        }
      ]
    },
    {
      id: 'teknik-otomotif',
      name: 'TRO',
      fullName: 'D-IV Teknologi Rekayasa Otomotif',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3',
      semester: 'Semester Ganjil',
      tahunAkademik: 'TA 2025/2026',
      kelasCount: 1,
      kelasSchedules: [
        {
          kelas: '1A',
          jadwal: [
            {
              id: 23,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Mesin Otomotif',
              dosen: '',
              ruangan: '',
              color: 'bg-rose-500'
            },
            {
              id: 24,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Elektronika',
              dosen: '',
              ruangan: '',
              color: 'bg-indigo-500'
            }
          ]
        }
      ]
    },
    {
      id: 'akuntansi',
      name: 'AK',
      fullName: 'D-III Akuntansi',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f',
      semester: 'Semester Ganjil',
      tahunAkademik: 'TA 2025/2026',
      kelasCount: 1,
      kelasSchedules: [
        {
          kelas: '1A',
          jadwal: [
            {
              id: 25,
              hari: 'Senin',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Pengantar Akuntansi',
              dosen: '',
              ruangan: '',
              color: 'bg-emerald-500'
            },
            {
              id: 26,
              hari: 'Senin',
              jamMulai: '08:40',
              jamSelesai: '10:20',
              mataKuliah: 'Ekonomi Mikro',
              dosen: '',
              ruangan: '',
              color: 'bg-amber-500'
            },
            {
              id: 27,
              hari: 'Selasa',
              jamMulai: '07:00',
              jamSelesai: '08:40',
              mataKuliah: 'Perpajakan',
              dosen: '',
              ruangan: '',
              color: 'bg-sky-500'
            }
          ]
        }
      ]
    }
  ];

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const dataTersimpan = localStorage.getItem(this.STORAGE_KEY);

      if (dataTersimpan) {
        try {
          this.prodiList = JSON.parse(dataTersimpan);
        } catch (error) {
          console.error('Gagal membaca data jadwal:', error);
          this.simpanKeStorage();
        }
      } else {
        this.simpanKeStorage();
      }
    }
  }

  private simpanKeStorage(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(this.prodiList)
      );
    }
  }

  getAllProdi(): ProdiScheduleData[] {
    return this.prodiList;
  }

  getProdiById(id: string): ProdiScheduleData | undefined {
    return this.prodiList.find(
      prodi => prodi.id.toLowerCase() === id.toLowerCase()
    );
  }

  tambahJadwal(
    prodiId: string,
    kelas: string,
    jadwal: JadwalItem
  ): void {
    const prodi = this.getProdiById(prodiId);
    if (!prodi) return;

    let kelasData = prodi.kelasSchedules.find(
      item => item.kelas === kelas
    );

    if (!kelasData) {
      kelasData = { kelas, jadwal: [] };
      prodi.kelasSchedules.push(kelasData);
    }

    kelasData.jadwal.push(jadwal);
    prodi.kelasCount = prodi.kelasSchedules.length;

    this.simpanKeStorage();
  }

  editJadwal(
    prodiId: string,
    kelas: string,
    jadwalId: number,
    perubahan: Partial<JadwalItem>
  ): void {
    const prodi = this.getProdiById(prodiId);
    const kelasData = prodi?.kelasSchedules.find(
      item => item.kelas === kelas
    );

    const jadwal = kelasData?.jadwal.find(
      item => item.id === jadwalId
    );

    if (jadwal) {
      Object.assign(jadwal, perubahan);
      this.simpanKeStorage();
    }
  }

  hapusJadwal(
    prodiId: string,
    kelas: string,
    jadwalId: number
  ): void {
    const prodi = this.getProdiById(prodiId);
    const kelasData = prodi?.kelasSchedules.find(
      item => item.kelas === kelas
    );

    if (kelasData) {
      kelasData.jadwal = kelasData.jadwal.filter(
        item => item.id !== jadwalId
      );

      prodi!.kelasCount = prodi!.kelasSchedules.length;
      this.simpanKeStorage();
    }
  }
}

export const states = [
  'Dashboard',
  'InputPencarian',
  'CariPenerbangan',
  'DaftarPenerbangan',
  'PilihTiket',
  'FormDataDiri',
  'IsiDataPenumpang',
  'PilihKursi',
  'LanjutPembayaran'
];

export const transitions = {
  Dashboard: { InputPencarian: 1.0 },
  InputPencarian: { CariPenerbangan: 1.0 },
  CariPenerbangan: { DaftarPenerbangan: 1.0 },
  DaftarPenerbangan: { PilihTiket: 1.0 },
  PilihTiket: { FormDataDiri: 1.0 },
  FormDataDiri: { IsiDataPenumpang: 1.0 },
  IsiDataPenumpang: { PilihKursi: 1.0 },
  PilihKursi: { LanjutPembayaran: 1.0 }
};

export const rewards = {
  'Dashboard->InputPencarian': 1,
  'InputPencarian->CariPenerbangan': 1,
  'CariPenerbangan->DaftarPenerbangan': 2,
  'DaftarPenerbangan->PilihTiket': 2,
  'PilihTiket->FormDataDiri': 1,
  'FormDataDiri->IsiDataPenumpang': 3,
  'IsiDataPenumpang->PilihKursi': 3,
  'PilihKursi->LanjutPembayaran': 2
};

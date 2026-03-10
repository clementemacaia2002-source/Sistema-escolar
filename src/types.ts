export interface Student {
  id: string;
  enrollmentCode: string;
  enrollmentType: 'Matrícula' | 'Reconfirmação';
  enrollmentPrice: number;
  name: string;
  gender: 'M' | 'F';
  dob: string;
  age: number;
  class: string;
  turma: string;
  period: string;
  academicYear: string;
  enrollmentDate: string;
  parentName: string;
  phone: string;
  photo?: string;
  staffName: string;
  staffCode: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  months: string[];
  paymentDate: string;
  amount: number;
  employeeName: string;
  employeeCode: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  code: string;
}

export const CLASSES = ['1ª Classe', '2ª Classe', '3ª Classe', '4ª Classe', '5ª Classe', '6ª Classe', '7ª Classe', '8ª Classe', '9ª Classe', '10ª Classe', '11ª Classe', '12ª Classe'];
export const PERIODS = ['Manhã', 'Tarde', 'Noite'];
export const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

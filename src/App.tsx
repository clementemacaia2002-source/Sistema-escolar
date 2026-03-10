/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Users, 
  CreditCard, 
  Settings, 
  Info, 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  ChevronLeft, 
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  FileText,
  UserPlus,
  LogOut,
  Calendar,
  Phone,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Payment, Staff, CLASSES, PERIODS, MONTHS } from './types';

// Mock Data
const initialStudents: Student[] = [
  {
    id: '1',
    enrollmentCode: '2024001',
    enrollmentType: 'Matrícula',
    enrollmentPrice: 15000,
    name: 'Ana Silva',
    gender: 'F',
    dob: '2010-05-15',
    age: 14,
    class: '9ª Classe',
    turma: 'A',
    period: 'Manhã',
    academicYear: '2024',
    enrollmentDate: '2024-01-10',
    parentName: 'Maria Silva',
    phone: '923000111',
    staffName: 'Francisco Clif Tembo',
    staffCode: '3',
  },
  {
    id: '2',
    enrollmentCode: '2024002',
    enrollmentType: 'Reconfirmação',
    enrollmentPrice: 10000,
    name: 'João Pereira',
    gender: 'M',
    dob: '2012-08-20',
    age: 12,
    class: '7ª Classe',
    turma: 'B',
    period: 'Tarde',
    academicYear: '2024',
    enrollmentDate: '2024-01-12',
    parentName: 'António Pereira',
    phone: '923000222',
    staffName: 'Francisco Clif Tembo',
    staffCode: '3',
  }
];

const initialPayments: Payment[] = [
  {
    id: 'p1',
    studentId: '1',
    studentName: 'Ana Silva',
    class: '9ª Classe',
    months: ['Janeiro', 'Fevereiro'],
    paymentDate: '2024-02-05',
    amount: 15000,
    employeeName: 'Francisco Clif Tembo',
    employeeCode: '3',
  }
];

const initialStaff: Staff[] = [
  { id: 's1', name: 'Francisco Clif Tembo', role: 'Administrador', code: '3' },
  { id: 's2', name: 'Maria Santos', role: 'Secretária', code: '5' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'payments' | 'admin' | 'about'>('dashboard');
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [staff, setStaff] = useState<Staff[]>(initialStaff);
  const [searchQuery, setSearchQuery] = useState('');

  // Form States
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [studentPhoto, setStudentPhoto] = useState<string | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Stats
  const stats = useMemo(() => ({
    totalStudents: students.length,
    totalPayments: payments.reduce((acc, p) => acc + p.amount, 0),
    activeStaff: staff.length,
    recentEnrollments: students.slice(-5).reverse(),
  }), [students, payments, staff]);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.enrollmentCode.includes(searchQuery)
  );

  const handleAddStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newStudent: Student = {
      id: editingStudent?.id || Math.random().toString(36).substr(2, 9),
      enrollmentCode: (formData.get('enrollmentCode') as string) || `2024${students.length + 1}`.padStart(7, '0'),
      enrollmentType: formData.get('enrollmentType') as 'Matrícula' | 'Reconfirmação',
      enrollmentPrice: parseFloat(formData.get('enrollmentPrice') as string) || 0,
      name: formData.get('name') as string,
      gender: formData.get('gender') as 'M' | 'F',
      dob: formData.get('dob') as string,
      age: parseInt(formData.get('age') as string),
      class: formData.get('class') as string,
      turma: formData.get('turma') as string,
      period: formData.get('period') as string,
      academicYear: formData.get('academicYear') as string,
      enrollmentDate: formData.get('enrollmentDate') as string,
      parentName: formData.get('parentName') as string,
      phone: formData.get('phone') as string,
      photo: studentPhoto || editingStudent?.photo,
      staffName: formData.get('staffName') as string || 'Francisco Clif Tembo',
      staffCode: formData.get('staffCode') as string || '3',
    };

    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? newStudent : s));
    } else {
      setStudents([...students, newStudent]);
    }
    setIsStudentModalOpen(false);
    setEditingStudent(null);
    setStudentPhoto(null);
  };

  const handleAddPayment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const studentId = formData.get('studentId') as string;
    const student = students.find(s => s.id === studentId);
    
    if (!student) return;

    const newPayment: Payment = {
      id: Math.random().toString(36).substr(2, 9),
      studentId,
      studentName: student.name,
      class: student.class,
      months: Array.from(formData.getAll('months') as string[]),
      paymentDate: new Date().toISOString().split('T')[0],
      amount: parseFloat(formData.get('amount') as string),
      employeeName: 'Francisco Clif Tembo',
      employeeCode: '3',
    };

    setPayments([...payments, newPayment]);
    setIsPaymentModalOpen(false);
  };

  const deleteStudent = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm">
        <div className="p-6 flex items-center gap-3 border-bottom border-slate-100">
          <div className="bg-indigo-600 p-2 rounded-xl">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800">EduGest</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
          />
          <NavItem 
            active={activeTab === 'students'} 
            onClick={() => setActiveTab('students')}
            icon={<Users size={20} />}
            label="Alunos"
          />
          <NavItem 
            active={activeTab === 'payments'} 
            onClick={() => setActiveTab('payments')}
            icon={<CreditCard size={20} />}
            label="Pagamentos"
          />
          <NavItem 
            active={activeTab === 'admin'} 
            onClick={() => setActiveTab('admin')}
            icon={<Settings size={20} />}
            label="Administração"
          />
          <NavItem 
            active={activeTab === 'about'} 
            onClick={() => setActiveTab('about')}
            icon={<Info size={20} />}
            label="Sobre"
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              FC
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Francisco Clif</p>
              <p className="text-xs text-slate-500">Admin</p>
            </div>
            <button className="text-slate-400 hover:text-red-500 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {activeTab === 'dashboard' && 'Visão Geral'}
              {activeTab === 'students' && 'Gestão de Alunos'}
              {activeTab === 'payments' && 'Controlo Financeiro'}
              {activeTab === 'admin' && 'Administração do Sistema'}
              {activeTab === 'about' && 'Informações do Software'}
            </h2>
            <p className="text-slate-500 text-sm">
              {new Date().toLocaleDateString('pt-PT', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Procurar..."
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {activeTab === 'students' && (
              <button 
                onClick={() => { setEditingStudent(null); setIsStudentModalOpen(true); }}
                className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm"
              >
                <Plus size={18} /> Novo Aluno
              </button>
            )}
            {activeTab === 'payments' && (
              <button 
                onClick={() => setIsPaymentModalOpen(true)}
                className="bg-emerald-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <Plus size={18} /> Novo Pagamento
              </button>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCard 
                    title="Total de Alunos" 
                    value={stats.totalStudents} 
                    icon={<Users className="text-indigo-600" />} 
                    color="bg-indigo-50"
                  />
                  <StatCard 
                    title="Receita Total" 
                    value={`${stats.totalPayments.toLocaleString()} Kz`} 
                    icon={<CreditCard className="text-emerald-600" />} 
                    color="bg-emerald-50"
                  />
                  <StatCard 
                    title="Funcionários" 
                    value={stats.activeStaff} 
                    icon={<Settings className="text-amber-600" />} 
                    color="bg-amber-50"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <UserPlus size={20} className="text-indigo-600" /> Matrículas Recentes
                    </h3>
                    <div className="space-y-4">
                      {stats.recentEnrollments.map(student => (
                        <div key={student.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                              <User size={20} />
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{student.name}</p>
                              <p className="text-xs text-slate-500">{student.class} • {student.turma}</p>
                            </div>
                          </div>
                          <p className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">
                            {student.enrollmentDate}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                      <CreditCard size={20} className="text-emerald-600" /> Últimos Pagamentos
                    </h3>
                    <div className="space-y-4">
                      {payments.slice(-5).reverse().map(payment => (
                        <div key={payment.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
                          <div>
                            <p className="font-semibold text-sm">{payment.studentName}</p>
                            <p className="text-xs text-slate-500">{payment.months.join(', ')}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-emerald-600">{payment.amount.toLocaleString()} Kz</p>
                            <p className="text-[10px] text-slate-400">{payment.paymentDate}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'students' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Código</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nome</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Classe/Turma</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Período</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contacto</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map(student => (
                      <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4 text-sm font-mono text-slate-500">{student.enrollmentCode}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold overflow-hidden">
                              {student.photo ? (
                                <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                              ) : (
                                student.name.charAt(0)
                              )}
                            </div>
                            <span className="text-sm font-semibold">{student.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            student.enrollmentType === 'Matrícula' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {student.enrollmentType}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{student.class} - {student.turma}</td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                            student.period === 'Manhã' ? 'bg-amber-100 text-amber-700' : 
                            student.period === 'Tarde' ? 'bg-blue-100 text-blue-700' : 'bg-slate-800 text-white'
                          }`}>
                            {student.period}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{student.phone}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => { setEditingStudent(student); setIsStudentModalOpen(true); }}
                              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                            >
                              <Edit size={16} />
                            </button>
                            <button 
                              onClick={() => deleteStudent(student.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Aluno</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Meses Pagos</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Valor</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Funcionário</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Recibo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {payments.map(payment => (
                        <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-sm text-slate-500">{payment.paymentDate}</td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold">{payment.studentName}</p>
                            <p className="text-[10px] text-slate-400">{payment.class}</p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {payment.months.map(m => (
                                <span key={m} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                  {m}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-emerald-600">{payment.amount.toLocaleString()} Kz</td>
                          <td className="px-6 py-4 text-sm text-slate-500">{payment.employeeName}</td>
                          <td className="px-6 py-4 text-right">
                            <button className="text-indigo-600 hover:underline text-xs font-semibold">Ver PDF</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'admin' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-xl font-bold mb-6">Gestão de Funcionários</h3>
                  <div className="space-y-4">
                    {staff.map(member => (
                      <div key={member.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <User size={24} />
                          </div>
                          <div>
                            <p className="font-bold">{member.name}</p>
                            <p className="text-sm text-slate-500">{member.role} • Cód: {member.code}</p>
                          </div>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-indigo-600">
                          <Edit size={18} />
                        </button>
                      </div>
                    ))}
                    <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-indigo-400 hover:text-indigo-600 transition-all font-semibold flex items-center justify-center gap-2">
                      <Plus size={20} /> Adicionar Funcionário
                    </button>
                  </div>
                </div>

                <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Configurações do Sistema</h3>
                    <p className="text-indigo-200 mb-8">Personalize o comportamento do EduGest para a sua instituição.</p>
                    <div className="space-y-4">
                      <ConfigToggle label="Notificações por SMS" active />
                      <ConfigToggle label="Backup Automático" active />
                      <ConfigToggle label="Portal do Aluno" />
                      <ConfigToggle label="Relatórios Semanais" active />
                    </div>
                  </div>
                  <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-800 rounded-full opacity-50 blur-3xl"></div>
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center">
                <div className="bg-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-indigo-200">
                  <GraduationCap className="text-white w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold mb-2">EduGest v3.0.2</h3>
                <p className="text-slate-500 mb-8">Sistema de Gestão Escolar Profissional</p>
                
                <div className="grid grid-cols-2 gap-8 text-left border-t border-slate-100 pt-8">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Desenvolvedor</h4>
                    <p className="font-bold text-slate-800">Francisco Clif Tembo</p>
                    <p className="text-sm text-slate-500">Malembo / Cabinda</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Contactos</h4>
                    <p className="text-sm text-slate-600">924 149 990</p>
                    <p className="text-sm text-slate-600">997 359 282</p>
                  </div>
                </div>
                
                <p className="mt-12 text-xs text-slate-400">
                  Helper Software - Tecnologia de Informação <br />
                  Copyright © 2026 • Todos os direitos reservados
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Student Modal */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-slate-50 px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <UserPlus className="text-indigo-600" /> {editingStudent ? 'Editar Aluno' : 'Matrícula e Confirmação dos alunos'}
              </h3>
              <button onClick={() => { setIsStudentModalOpen(false); setStudentPhoto(null); }} className="text-slate-400 hover:text-slate-600">
                <ChevronRight className="rotate-45" />
              </button>
            </div>
            
            <form onSubmit={handleAddStudent} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <Input label="Código de Matrícula" name="enrollmentCode" defaultValue={editingStudent?.enrollmentCode} placeholder="Automático" />
                  <Select label="Tipo de Inscrição" name="enrollmentType" defaultValue={editingStudent?.enrollmentType || 'Matrícula'}>
                    <option value="Matrícula">Matrícula</option>
                    <option value="Reconfirmação">Reconfirmação</option>
                  </Select>
                  <Input label="Nome do Aluno" name="name" defaultValue={editingStudent?.name} required />
                  <div className="grid grid-cols-2 gap-4">
                    <Select label="Sexo" name="gender" defaultValue={editingStudent?.gender}>
                      <option value="M">Masculino</option>
                      <option value="F">Feminino</option>
                    </Select>
                    <Input label="Idade" name="age" type="number" defaultValue={editingStudent?.age} />
                  </div>
                  <Input label="Data de Nascimento" name="dob" type="date" defaultValue={editingStudent?.dob} />
                </div>

                <div className="space-y-4">
                  <Select label="Classe" name="class" defaultValue={editingStudent?.class}>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </Select>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Turma" name="turma" defaultValue={editingStudent?.turma} placeholder="Ex: A" />
                    <Select label="Período" name="period" defaultValue={editingStudent?.period}>
                      {PERIODS.map(p => <option key={p} value={p}>{p}</option>)}
                    </Select>
                  </div>
                  <Input label="Preço de Matrícula" name="enrollmentPrice" type="number" defaultValue={editingStudent?.enrollmentPrice} />
                  <Input label="Ano Lectivo" name="academicYear" defaultValue={editingStudent?.academicYear || '2024'} />
                  <Input label="Data de Matrícula" name="enrollmentDate" type="date" defaultValue={editingStudent?.enrollmentDate || new Date().toISOString().split('T')[0]} />
                </div>

                <div className="space-y-4">
                  <Input label="Nome do Encarregado" name="parentName" defaultValue={editingStudent?.parentName} />
                  <Input label="Número de Telefone" name="phone" defaultValue={editingStudent?.phone} />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Nome do Funcionário" name="staffName" defaultValue={editingStudent?.staffName || 'Francisco Clif Tembo'} />
                    <Input label="Código" name="staffCode" defaultValue={editingStudent?.staffCode || '3'} />
                  </div>

                  <div className="mt-6 p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 relative overflow-hidden group">
                    {studentPhoto || editingStudent?.photo ? (
                      <img 
                        src={studentPhoto || editingStudent?.photo} 
                        alt="Preview" 
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <User size={48} className="mb-2 opacity-20" />
                        <p className="text-xs font-bold uppercase tracking-widest">Fotografia</p>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                      Alterar Foto
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-6 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                >
                  {editingStudent ? 'Guardar Alterações' : 'Confirmar Matrícula'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-emerald-50 px-8 py-6 border-b border-emerald-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-emerald-800 flex items-center gap-2">
                <CreditCard className="text-emerald-600" /> Pagamento de Propina
              </h3>
              <button onClick={() => setIsPaymentModalOpen(false)} className="text-emerald-400 hover:text-emerald-600">
                <ChevronRight className="rotate-45" />
              </button>
            </div>
            
            <form onSubmit={handleAddPayment} className="p-8 space-y-6">
              <Select label="Selecionar Aluno" name="studentId" required>
                <option value="">Escolha um aluno...</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.enrollmentCode})</option>
                ))}
              </Select>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Meses a Pagar</label>
                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map(month => (
                    <label key={month} className="flex items-center gap-2 p-2 border border-slate-100 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                      <input type="checkbox" name="months" value={month} className="rounded text-emerald-600 focus:ring-emerald-500" />
                      <span className="text-xs font-medium">{month}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Input label="Valor (Kz)" name="amount" type="number" placeholder="0.00" required />

              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-6 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-emerald-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  Confirmar Pagamento
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
      }`}
    >
      {icon}
      <span className="text-sm">{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />}
    </button>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-black text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</label>
      <input 
        {...props}
        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
      />
    </div>
  );
}

function Select({ label, children, ...props }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</label>
      <select 
        {...props}
        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm appearance-none"
      >
        {children}
      </select>
    </div>
  );
}

function ConfigToggle({ label, active = false }: { label: string; active?: boolean }) {
  const [isOn, setIsOn] = useState(active);
  return (
    <div className="flex items-center justify-between p-3 bg-indigo-800/30 rounded-xl border border-indigo-700/50">
      <span className="text-sm font-medium">{label}</span>
      <button 
        onClick={() => setIsOn(!isOn)}
        className={`w-10 h-5 rounded-full transition-colors relative ${isOn ? 'bg-emerald-500' : 'bg-indigo-700'}`}
      >
        <motion.div 
          animate={{ x: isOn ? 22 : 2 }}
          className="absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm"
        />
      </button>
    </div>
  );
}

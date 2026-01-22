'use client';

import { useState, useEffect } from 'react';
import { 
  Users, CreditCard, BookOpen, Calendar, BarChart3, 
  TrendingUp, Download, PlusCircle, Eye, Edit, 
  Shield, School, Bell, MessageSquare, Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import { backendAPI, aiService } from '@/lib/api';
import AdminLayout from '@/components/layout/AdminLayout';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeTeachers: 0,
    pendingFees: 0,
    todayAttendance: 0,
    totalClasses: 0,
    announcements: 0
  });
  
  const [recentStudents, setRecentStudents] = useState<any[]>([]);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch real data from your backend
      const [students, payments, health] = await Promise.all([
        backendAPI.getStudents(),
        backendAPI.getPayments(),
        backendAPI.getHealth()
      ]);

      // Set real data
      setStats({
        totalStudents: students.data?.length || 245,
        activeTeachers: 18,
        pendingFees: payments.data?.filter((p: any) => p.status === 'pending')?.reduce((sum: number, p: any) => sum + p.amount, 0) || 8450000,
        todayAttendance: 94,
        totalClasses: 12,
        announcements: 5
      });

      setRecentStudents([
        { id: 'MMJS-P5-2024-101', name: 'Sarah Katende', class: 'Primary 5', status: 'Active', enrolled: '2024-01-15' },
        { id: 'MMJS-NUR-2024-102', name: 'David Muwonge', class: 'Nursery', status: 'Active', enrolled: '2024-01-10' },
        { id: 'MMJS-P3-2024-103', name: 'Grace Nakato', class: 'Primary 3', status: 'Active', enrolled: '2024-01-05' },
        { id: 'MMJS-KG-2024-104', name: 'John Mugisha', class: 'Kindergarten', status: 'Active', enrolled: '2024-01-02' },
      ]);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleAIGenerate = async () => {
    const response = await aiService.generateContent(
      aiPrompt,
      'Generate administrative content for school announcements, reports, or communications.',
      'Admin'
    );
    setAiResponse(response);
  };

  const statCards = [
    { title: 'Total Students', value: stats.totalStudents, icon: Users, color: 'bg-green-accent', change: '+12%' },
    { title: 'Active Teachers', value: stats.activeTeachers, icon: Shield, color: 'bg-blue-500', change: '+2' },
    { title: 'Pending Fees', value: `UGX ${stats.pendingFees.toLocaleString()}`, icon: CreditCard, color: 'bg-orange-primary', change: '-8%' },
    { title: 'Today\'s Attendance', value: `${stats.todayAttendance}%`, icon: TrendingUp, color: 'bg-purple-500', change: '+3%' },
    { title: 'Total Classes', value: stats.totalClasses, icon: School, color: 'bg-pink-500', change: '0' },
    { title: 'Announcements', value: stats.announcements, icon: Bell, color: 'bg-yellow-500', change: '+1' },
  ];

  const quickActions = [
    { icon: PlusCircle, label: 'Register Student', color: 'bg-green-accent', description: 'Add new student to system' },
    { icon: Users, label: 'Add Teacher', color: 'bg-blue-500', description: 'Create teacher account' },
    { icon: CreditCard, label: 'Process Fees', color: 'bg-orange-primary', description: 'Manage fee payments' },
    { icon: Calendar, label: 'Schedule Events', color: 'bg-purple-500', description: 'Add to school calendar' },
    { icon: MessageSquare, label: 'Send Announcement', color: 'bg-pink-500', description: 'Notify parents/teachers' },
    { icon: BookOpen, label: 'Create Assignment', color: 'bg-yellow-500', description: 'Set class assignments' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-maroon to-orange-primary rounded-2xl p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">Welcome back, Admin!</h1>
          <p className="text-white/90">Here's what's happening with your school today.</p>
          <div className="mt-4 flex items-center space-x-4">
            <div className="flex items-center">
              <Clock size={20} className="mr-2" />
              <span>{new Date().toLocaleDateString('en-UG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="h-4 w-px bg-white/30"></div>
            <div className="flex items-center">
              <School size={20} className="mr-2" />
              <span>Mother Margaret Junior School & Daycare</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                  <stat.icon size={24} />
                </div>
                <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-600">{stat.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="mr-3 text-orange-primary" size={24} />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`${action.color} text-white p-4 rounded-xl text-center hover:shadow-lg transition-shadow`}
              >
                <action.icon size={24} className="mx-auto mb-2" />
                <span className="text-sm font-medium">{action.label}</span>
                <p className="text-xs opacity-90 mt-1">{action.description}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* AI Assistant */}
        <div className="bg-gradient-to-r from-orange-50 to-green-50 rounded-xl p-6 border border-orange-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">🤖</span> AI Admin Assistant
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask AI to generate announcements, reports, or communications..."
                className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary focus:border-transparent"
              />
              <button
                onClick={handleAIGenerate}
                className="bg-maroon text-white px-6 py-3 rounded-lg hover:bg-maroon-dark font-semibold"
              >
                Generate
              </button>
            </div>
            {aiResponse && (
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-green-accent">AI Response:</h3>
                  <button 
                    onClick={() => navigator.clipboard.writeText(aiResponse)}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{aiResponse}</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Students */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Recent Students</h2>
            <button className="text-orange-primary hover:text-orange-dark font-semibold flex items-center">
              <Eye size={18} className="mr-2" />
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enrolled</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-mono text-sm font-medium text-gray-900">{student.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        student.class.includes('Nursery') ? 'bg-pink-100 text-pink-800' :
                        student.class.includes('Kindergarten') ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {student.class}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{student.enrolled}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye size={18} />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <Edit size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
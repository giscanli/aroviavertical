'use client';

import { useState, useEffect } from 'react';
import { Mail, MessageSquare, CheckCircle, XCircle, Clock } from 'lucide-react';

interface ContactRecord {
  _id: string;
  companyId: string;
  companyName: string;
  contactType: 'email' | 'whatsapp';
  subject?: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function ContactHistory() {
  const [history, setHistory] = useState<ContactRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactTypeFilter, setContactTypeFilter] = useState('');

  useEffect(() => {
    fetchHistory();
  }, [contactTypeFilter]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (contactTypeFilter) params.contactType = contactTypeFilter;

      const response = await fetch(`/api/contact/history?${new URLSearchParams(params)}`);
      const data = await response.json();
      setHistory(data.history || []);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'read':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'replied':
        return <CheckCircle className="w-5 h-5 text-purple-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('tr-TR');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">İletişim Geçmişi</h2>
        <select
          value={contactTypeFilter}
          onChange={(e) => setContactTypeFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">Tüm İletişimler</option>
          <option value="email">E-posta</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : (
        <div className="space-y-4">
          {history.map((record) => (
            <div key={record._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {record.contactType === 'email' ? (
                    <Mail className="w-5 h-5 text-blue-500" />
                  ) : (
                    <MessageSquare className="w-5 h-5 text-green-500" />
                  )}
                  <div>
                    <div className="font-medium text-gray-900">{record.companyName}</div>
                    {record.subject && <div className="text-sm text-gray-600">{record.subject}</div>}
                  </div>
                </div>
                {getStatusIcon(record.status)}
              </div>
              <div className="text-sm text-gray-700 mb-3">
                {record.message.substring(0, 200)}
                {record.message.length > 200 && '...'}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    record.contactType === 'email' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {record.contactType === 'email' ? 'E-posta' : 'WhatsApp'}
                  </span>
                  <span className="text-xs text-gray-500">{formatDate(record.createdAt)}</span>
                </div>
                <span className="text-xs font-medium text-gray-700 capitalize">{record.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, Mail, MessageSquare, Sparkles, Plus, MapPin, Edit2, ExternalLink } from 'lucide-react';

interface Company {
  _id: string;
  name: string;
  phone?: string;
  email?: string;
  website?: string;
  address: string;
  city: string;
  sector: string;
  rating?: number;
  status: string;
}

interface CompanyListProps {
  onUpdate: () => void;
}

export default function CompanyList({ onUpdate }: CompanyListProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [sectorFilter, setSectorFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sendingTo, setSendingTo] = useState<string | null>(null);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [contactType, setContactType] = useState<'email' | 'whatsapp'>('email');
  const [showImportModal, setShowImportModal] = useState(false);
  const [importQuery, setImportQuery] = useState('');
  const [importLocation, setImportLocation] = useState('');
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{ success: boolean; message: string } | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [editForm, setEditForm] = useState<Partial<Company>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, [searchQuery, cityFilter, sectorFilter, statusFilter]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchQuery) params.search = searchQuery;
      if (cityFilter) params.city = cityFilter;
      if (sectorFilter) params.sector = sectorFilter;
      if (statusFilter) params.status = statusFilter;

      const response = await fetch(`/api/companies?${new URLSearchParams(params)}`);
      const data = await response.json();
      setCompanies(data.companies || []);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const params: any = {};
      if (cityFilter) params.city = cityFilter;
      if (sectorFilter) params.sector = sectorFilter;
      if (statusFilter) params.status = statusFilter;

      const response = await fetch(`/api/companies/export?${new URLSearchParams(params)}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `arovia-firmalar-${Date.now()}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const handleSendEmail = async (company: Company) => {
    setSendingTo(company._id);
    try {
      const response = await fetch('/api/contact/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId: company._id }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.isTestMode) {
          alert('Test Modu: Email gönderilmedi. SMTP bilgileri gerekli. Kontrol panelinde log kaydı görüntülenebilir.');
        } else {
          alert('E-posta başarıyla gönderildi!');
        }
        onUpdate();
      } else {
        alert(data.message || data.error || 'E-posta gönderilemedi');
      }
    } catch (error) {
      alert('Bir hata oluştu');
    } finally {
      setSendingTo(null);
    }
  };

  const handleSendWhatsApp = async (company: Company) => {
    setSendingTo(company._id);
    try {
      const response = await fetch('/api/contact/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId: company._id }),
      });
      const data = await response.json();
      if (data.success) {
        if (data.isTestMode) {
          alert('Test Modu: WhatsApp mesajı gönderilmedi. Twilio API bilgileri gerekli. Kontrol panelinde log kaydı görüntülenebilir.');
        } else {
          alert('WhatsApp mesajı başarıyla gönderildi!');
        }
        onUpdate();
      } else {
        alert(data.message || data.error || 'WhatsApp mesajı gönderilemedi');
      }
    } catch (error) {
      alert('Bir hata oluştu');
    } finally {
      setSendingTo(null);
    }
  };

  const handleExtractEmail = async (company: Company) => {
    if (!company.website) {
      alert('Bu firmanın web sitesi bilgisi yok');
      return;
    }

    setSendingTo(company._id);
    try {
      const response = await fetch('/api/companies/extract-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId: company._id }),
      });
      const data = await response.json();
      
      if (data.success) {
        alert(`${data.message}\n\nBulunan email'ler:\n${data.emails.join('\n')}`);
        fetchCompanies();
        onUpdate();
      } else {
        alert(data.message || data.error || 'Email çıkarılamadı');
      }
    } catch (error) {
      alert('Bir hata oluştu');
    } finally {
      setSendingTo(null);
    }
  };

  const handleAISuggest = async (company: Company, type: 'email' | 'whatsapp') => {
    setSelectedCompany(company);
    setContactType(type);
    setShowAIModal(true);
    setAiSuggestion('Yükleniyor...');

    try {
      const response = await fetch('/api/contact/ai-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId: company._id, contactType: type }),
      });
      const data = await response.json();
      setAiSuggestion(data.message || 'Mesaj oluşturulamadı');
    } catch (error) {
      setAiSuggestion('Hata oluştu');
    }
  };

  const handleSendAI = async () => {
    if (!selectedCompany) return;

    setShowAIModal(false);
    setSendingTo(selectedCompany._id);

    try {
      const endpoint = contactType === 'email' ? '/api/contact/send-email' : '/api/contact/send-whatsapp';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId: selectedCompany._id,
          customMessage: aiSuggestion,
        }),
      });
      const data = await response.json();
      if (data.success) {
        alert(`${contactType === 'email' ? 'E-posta' : 'WhatsApp'} başarıyla gönderildi!`);
        onUpdate();
      }
    } catch (error) {
      alert('Bir hata oluştu');
    } finally {
      setSendingTo(null);
    }
  };

  const handleEditCompany = (company: Company) => {
    setEditingCompany(company);
    setEditForm({
      name: company.name,
      email: company.email || '',
      phone: company.phone || '',
      website: company.website || '',
      address: company.address,
      city: company.city,
      sector: company.sector,
      status: company.status,
    });
    setShowEditModal(true);
  };

  const handleSaveCompany = async () => {
    if (!editingCompany) return;

    setSaving(true);
    try {
      const response = await fetch(`/api/companies/${editingCompany._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });

      const data = await response.json();

      if (response.ok) {
        setShowEditModal(false);
        setEditingCompany(null);
        fetchCompanies();
        onUpdate();
        alert('Firma bilgileri güncellendi!');
      } else {
        alert(data.error || 'Güncelleme başarısız oldu');
      }
    } catch (error: any) {
      alert('Bir hata oluştu: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleImportCompanies = async () => {
    if (!importQuery.trim()) {
      alert('Lütfen arama sorgusu girin (örn: restoran, otel, kuaför)');
      return;
    }

    setImporting(true);
    setImportResult(null);

    try {
      const response = await fetch('/api/companies/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: importQuery,
          location: importLocation || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        let message = data.message || `${data.imported || 0} firma içe aktarıldı`;
        if (data.totalFound !== undefined) {
          message += ` (${data.totalFound} sonuç bulundu)`;
        }
        setImportResult({ success: true, message });
        setImportQuery('');
        setImportLocation('');
        fetchCompanies();
        onUpdate();
        setTimeout(() => {
          setShowImportModal(false);
          setImportResult(null);
        }, 4000);
      } else {
        let errorMsg = data.error || 'Firma çekme başarısız oldu';
        if (errorMsg.includes('GOOGLE_MAPS_API_KEY')) {
          errorMsg = 'Google Maps API key tanımlı değil. Lütfen .env.local dosyasına GOOGLE_MAPS_API_KEY ekleyin.';
        }
        setImportResult({ success: false, message: errorMsg });
      }
    } catch (error: any) {
      setImportResult({ success: false, message: error.message || 'Bir hata oluştu' });
    } finally {
      setImporting(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-gray-100 text-gray-800',
      contacted: 'bg-blue-100 text-blue-800',
      interested: 'bg-yellow-100 text-yellow-800',
      qualified: 'bg-green-100 text-green-800',
      closed: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Firma Listesi</h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowImportModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Firma Çek</span>
            </button>
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Listeyi Dışa Aktar</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <input
            type="text"
            placeholder="Şehir"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <input
            type="text"
            placeholder="Sektör"
            value={sectorFilter}
            onChange={(e) => setSectorFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Tüm Durumlar</option>
            <option value="new">Yeni</option>
            <option value="contacted">İletişim Kuruldu</option>
            <option value="interested">İlgilendi</option>
            <option value="qualified">Nitelikli</option>
            <option value="closed">Kapalı</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Firma</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İletişim</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Konum</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sektör</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {companies.map((company) => (
                  <tr key={company._id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{company.name}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {company.email && <div>{company.email}</div>}
                        {company.phone && <div>{company.phone}</div>}
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{company.city}</div>
                      <div className="text-xs text-gray-500">{company.address}</div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{company.sector}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(company.status)}`}>
                        {company.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditCompany(company)}
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                          title="Düzenle"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        {company.website && !company.email && (
                          <button
                            onClick={() => handleExtractEmail(company)}
                            disabled={sendingTo === company._id}
                            className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg disabled:opacity-50"
                            title="Web Sitesinden Email Çıkar"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </button>
                        )}
                        {company.email && (
                          <button
                            onClick={() => handleSendEmail(company)}
                            disabled={sendingTo === company._id}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg disabled:opacity-50"
                            title="E-posta Gönder"
                          >
                            <Mail className="w-5 h-5" />
                          </button>
                        )}
                        {company.phone && (
                          <button
                            onClick={() => handleSendWhatsApp(company)}
                            disabled={sendingTo === company._id}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg disabled:opacity-50"
                            title="WhatsApp Gönder"
                          >
                            <MessageSquare className="w-5 h-5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleAISuggest(company, 'email')}
                          className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg"
                          title="AI Öneri"
                        >
                          <Sparkles className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAIModal && selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">AI Mesaj Önerisi</h3>
                <button
                  onClick={() => setShowAIModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 font-medium">{selectedCompany.name}</p>
                <p className="text-xs text-gray-500">{selectedCompany.sector}</p>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Mesaj:</label>
                <textarea
                  value={aiSuggestion}
                  onChange={(e) => setAiSuggestion(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowAIModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  İptal
                </button>
                <button
                  onClick={handleSendAI}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Gönder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-primary-600" />
                  <h3 className="text-xl font-bold text-gray-900">Google Maps'ten Firma Çek</h3>
                </div>
                <button
                  onClick={() => {
                    setShowImportModal(false);
                    setImportResult(null);
                    setImportQuery('');
                    setImportLocation('');
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Arama Sorgusu <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={importQuery}
                  onChange={(e) => setImportQuery(e.target.value)}
                  placeholder="Örn: restoran, otel, kuaför, kafe, güzellik merkezi"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled={importing}
                />
                <p className="mt-1 text-xs text-gray-500">
                  Google Maps'te arayacağınız firma türünü yazın
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Şehir/Lokasyon <span className="text-gray-400">(Opsiyonel)</span>
                </label>
                <input
                  type="text"
                  value={importLocation}
                  onChange={(e) => setImportLocation(e.target.value)}
                  placeholder="Örn: İstanbul, Ankara, İzmir"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  disabled={importing}
                />
                <p className="mt-1 text-xs text-gray-500">
                  Belirtmezseniz genel arama yapılır
                </p>
              </div>

              {importResult && (
                <div
                  className={`mb-4 p-4 rounded-lg ${
                    importResult.success
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  <p className="text-sm font-medium">{importResult.message}</p>
                </div>
              )}

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setShowImportModal(false);
                    setImportResult(null);
                    setImportQuery('');
                    setImportLocation('');
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  disabled={importing}
                >
                  İptal
                </button>
                <button
                  onClick={handleImportCompanies}
                  disabled={importing || !importQuery.trim()}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {importing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Çekiliyor...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      <span>Firmaları Çek</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Firma Bilgilerini Düzenle</h3>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingCompany(null);
                    setEditForm({});
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Firma Adı <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta Adresi
                  </label>
                  <input
                    type="email"
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={editForm.phone || ''}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    placeholder="0532 123 45 67"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Web Sitesi
                  </label>
                  <input
                    type="url"
                    value={editForm.website || ''}
                    onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                    placeholder="https://www.example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adres <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={editForm.address || ''}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Şehir <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.city || ''}
                      onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sektör <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editForm.sector || ''}
                      onChange={(e) => setEditForm({ ...editForm, sector: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durum
                  </label>
                  <select
                    value={editForm.status || 'new'}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="new">Yeni</option>
                    <option value="contacted">İletişim Kuruldu</option>
                    <option value="interested">İlgilendi</option>
                    <option value="qualified">Nitelikli</option>
                    <option value="closed">Kapalı</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingCompany(null);
                    setEditForm({});
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  disabled={saving}
                >
                  İptal
                </button>
                <button
                  onClick={handleSaveCompany}
                  disabled={saving || !editForm.name || !editForm.address || !editForm.city || !editForm.sector}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>Kaydediliyor...</span>
                    </>
                  ) : (
                    <span>Kaydet</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


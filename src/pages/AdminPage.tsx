import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Lock, Save, Loader2, Home, Monitor, ExternalLink } from 'lucide-react';

const ADMIN_PASSWORD = 'جميلة'; // Hardcoded as requested
const CHALETS = [1, 2, 3, 4, 5];

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [selectedChalet, setSelectedChalet] = useState<number | null>(null);
  
  const [guestName, setGuestName] = useState('');
  const [doorPassword, setDoorPassword] = useState('');
  const [wifiPassword, setWifiPassword] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [isGeneralWelcome, setIsGeneralWelcome] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('كلمة المرور غير صحيحة');
    }
  };

  useEffect(() => {
    if (selectedChalet !== null) {
      loadChaletData(selectedChalet);
    }
  }, [selectedChalet]);

  const loadChaletData = async (id: number) => {
    setIsLoading(true);
    try {
      const docRef = doc(db, 'chalets', `chalet${id}`);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setGuestName(data.guestName || '');
        setDoorPassword(data.doorPassword || '');
        setWifiPassword(data.wifiPassword || '');
        setAdminPhone(data.adminPhone || '');
        setIsGeneralWelcome(data.isGeneralWelcome || false);
      } else {
        setGuestName('');
        setDoorPassword('');
        setWifiPassword('');
        setAdminPhone('');
        setIsGeneralWelcome(false);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      alert('حدث خطأ أثناء تحميل البيانات');
      handleFirestoreError(error, OperationType.GET, `chalets/chalet${id}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedChalet === null) return;
    
    setIsSaving(true);
    try {
      const docRef = doc(db, 'chalets', `chalet${selectedChalet}`);
      await setDoc(docRef, {
        guestName,
        doorPassword,
        wifiPassword,
        adminPhone,
        isGeneralWelcome,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      alert('تم حفظ البيانات بنجاح');
    } catch (error) {
      console.error('Error saving data:', error);
      alert('حدث خطأ أثناء الحفظ');
      handleFirestoreError(error, OperationType.UPDATE, `chalets/chalet${selectedChalet}`);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-4 font-sans text-right" dir="rtl">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-zinc-100">
          <div className="flex justify-center mb-6 text-zinc-800">
            <Lock size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-bold text-center mb-6 text-zinc-800">لوحة الإدارة - شاليهات مكتنف</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-600 mb-2">كلمة المرور</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all"
                placeholder="أدخل كلمة المرور"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-zinc-900 text-white py-3 rounded-lg hover:bg-zinc-800 transition-colors font-medium text-lg"
            >
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-4 md:p-8 font-sans text-right" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-zinc-800 mb-8 text-center">إدارة شاليهات مكتنف</h1>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {CHALETS.map((id) => (
            <button
              key={id}
              onClick={() => setSelectedChalet(id)}
              className={`p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all duration-300 border ${
                selectedChalet === id 
                  ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg scale-105' 
                  : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:shadow-md'
              }`}
            >
              <Home size={32} strokeWidth={1.5} />
              <span className="font-medium text-lg">شاليه {id}</span>
            </button>
          ))}
        </div>

        {selectedChalet && (
          <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-zinc-100 pb-4">
              <h2 className="text-2xl font-semibold text-zinc-800">
                تحديث بيانات - شاليه {selectedChalet}
              </h2>
              <a
                href={`/tv/${selectedChalet}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-lg transition-colors border border-amber-200"
              >
                <Monitor className="w-4 h-4" />
                عرض شاشة الشاليه
                <ExternalLink className="w-3 h-3 ml-1 opacity-70" />
              </a>
            </div>
            
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-12 h-12 text-zinc-400 animate-spin mb-4" />
                <p className="text-zinc-500">جاري تحميل البيانات...</p>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 flex items-center gap-3 p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                    <input
                      type="checkbox"
                      id="generalWelcome"
                      checked={isGeneralWelcome}
                      onChange={(e) => setIsGeneralWelcome(e.target.checked)}
                      className="w-5 h-5 rounded text-zinc-900 focus:ring-zinc-900 border-zinc-300"
                    />
                    <label htmlFor="generalWelcome" className="font-medium text-zinc-800 cursor-pointer select-none">
                      تفعيل رسالة ترحيبية عامة (إخفاء اسم العميل)
                    </label>
                  </div>
                  <div className={`transition-opacity ${isGeneralWelcome ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">اسم العميل</label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      disabled={isGeneralWelcome}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all"
                      placeholder="مثال: أحمد محمد"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">كلمة مرور الباب</label>
                    <input
                      type="text"
                      value={doorPassword}
                      onChange={(e) => setDoorPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all"
                      placeholder="مثال: 12345"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">كلمة مرور Wi-Fi</label>
                    <input
                      type="text"
                      value={wifiPassword}
                      onChange={(e) => setWifiPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all"
                      placeholder="مثال: Chalet@2024"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">رقم التواصل مع الإدارة</label>
                    <input
                      type="text"
                      value={adminPhone}
                      onChange={(e) => setAdminPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all"
                      placeholder="مثال: 0500000000"
                    />
                  </div>
                </div>
                
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="w-full md:w-auto px-8 py-3 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-colors font-medium text-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Save className="w-5 h-5" />
                    )}
                    حفظ البيانات
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

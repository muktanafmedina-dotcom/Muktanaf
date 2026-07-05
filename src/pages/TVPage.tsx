import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { KeyRound, Wifi, Phone, Clock, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatInTimeZone } from 'date-fns-tz';
import { ar } from 'date-fns/locale';
import backgroundImage from '../assets/images/luxury_chalet_bg_1783262349436.jpg';

interface ChaletData {
  guestName: string;
  doorPassword: string;
  wifiPassword: string;
  adminPhone: string;
  isGeneralWelcome?: boolean;
}

export default function TVPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<ChaletData | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!id) return;
    
    const docRef = doc(db, 'chalets', `chalet${id}`);
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setData(docSnap.data() as ChaletData);
      } else {
        setData(null);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `chalets/chalet${id}`);
    });

    return () => unsubscribe();
  }, [id]);

  if (!data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-zinc-700 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans text-right text-white selection:bg-white/20" dir="rtl">
      {/* Background with luxury styling */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40 z-10"></div>
        {/* Subtle animated gradient orb for luxury feel */}
        <motion.div 
          className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-900/30 blur-[120px] z-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-zinc-600/20 blur-[120px] z-20"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-20 min-h-screen flex flex-col p-12 md:p-24 justify-between h-full">
        
        {/* Header: Logo and Clock */}
        <header className="flex justify-between items-start w-full">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl">
              <span className="font-serif text-3xl md:text-4xl text-amber-50">م</span>
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl tracking-wider text-amber-50">مكتنف</h1>
              <p className="text-zinc-400 text-sm md:text-base tracking-[0.3em] uppercase mt-1">Moktanaf Chalets</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col items-end gap-2 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl"
          >
            <div className="flex items-center gap-3 text-amber-50/90 text-2xl md:text-4xl font-light tracking-widest">
              <Clock className="w-6 h-6 md:w-8 md:h-8 opacity-70" />
              <span>{formatInTimeZone(currentTime, 'Asia/Riyadh', 'HH:mm')}</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400 text-lg md:text-xl">
              <CalendarDays className="w-5 h-5 opacity-70" />
              <span>{formatInTimeZone(currentTime, 'Asia/Riyadh', 'EEEE، d MMMM yyyy', { locale: ar })}</span>
            </div>
          </motion.div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col justify-center items-center py-12">
          <AnimatePresence mode="wait">
            {(data.guestName || data.isGeneralWelcome) && (
              <motion.div 
                key={data.isGeneralWelcome ? 'general' : data.guestName}
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-center w-full max-w-[90vw] mx-auto"
              >
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="text-6xl md:text-8xl lg:text-[7rem] font-serif text-amber-50/80 mb-6 md:mb-10"
                >
                  مرحباً بكم
                </motion.h2>
                
                {!data.isGeneralWelcome && (
                  <motion.h3 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-7xl md:text-9xl lg:text-[11rem] lg:leading-tight font-serif text-white mb-12 md:mb-16 drop-shadow-2xl font-bold"
                  >
                    الأستاذ / {data.guestName}
                  </motion.h3>
                )}
                
                {data.isGeneralWelcome && (
                  <motion.h3 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-7xl md:text-9xl lg:text-[10rem] lg:leading-tight font-serif text-white mb-12 md:mb-16 drop-shadow-2xl font-bold"
                  >
                    في شاليهات مكتنف
                  </motion.h3>
                )}

                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1.1 }}
                  className="text-2xl md:text-4xl lg:text-5xl leading-relaxed text-zinc-300 font-light max-w-6xl mx-auto text-center"
                  style={{ lineHeight: '1.8' }}
                >
                  بين هدوء المكان وجمال اللحظات... يسعدنا أن نرحب بكم في شاليهات مكتنف. نتمنى لكم إقامة مليئة بالراحة، والسكينة، والذكريات الجميلة التي تبقى في القلب. أهلًا وسهلًا بكم... ونتمنى أن تكون هذه الليلة بداية لحكاية لا تُنسى.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Info Cards (Glassmorphism) */}
        <footer className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-50/10 flex items-center justify-center mb-2">
                <KeyRound className="w-8 h-8 text-amber-100/90" />
              </div>
              <h4 className="text-xl text-zinc-400 font-medium">كلمة مرور الباب</h4>
              <p className="text-3xl font-mono tracking-widest text-white mt-2">{data.doorPassword || '---'}</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.7 }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-50/10 flex items-center justify-center mb-2">
                <Wifi className="w-8 h-8 text-amber-100/90" />
              </div>
              <h4 className="text-xl text-zinc-400 font-medium">كلمة مرور Wi-Fi</h4>
              <p className="text-3xl font-mono tracking-wider text-white mt-2">{data.wifiPassword || '---'}</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.9 }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-50/10 flex items-center justify-center mb-2">
                <Phone className="w-8 h-8 text-amber-100/90" />
              </div>
              <h4 className="text-xl text-zinc-400 font-medium">التواصل مع الإدارة</h4>
              <p className="text-3xl font-mono tracking-widest text-white mt-2" dir="ltr">{data.adminPhone || '---'}</p>
            </motion.div>

          </div>
        </footer>

      </div>
    </div>
  );
}

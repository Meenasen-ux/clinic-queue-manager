
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_NOTIFICATIONS } from '../constants';

const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-xl font-bold">Notifications</h1>
        </div>
        <button className="text-primary p-2">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <div className="p-4 space-y-8">
        <section>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Today</h2>
          <div className="space-y-4">
            {MOCK_NOTIFICATIONS.filter(n => n.time === 'Just now' || n.time === '45m ago').map(n => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Yesterday</h2>
          <div className="space-y-4">
            {MOCK_NOTIFICATIONS.filter(n => n.time === 'Yesterday').map(n => (
              <NotificationItem key={n.id} notification={n} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const NotificationItem: React.FC<{ notification: any }> = ({ notification }) => {
  const getTypeStyles = () => {
    switch(notification.type) {
      case 'urgent': return 'bg-primary/10 text-primary border-l-primary';
      case 'warning': return 'bg-amber-50 dark:bg-amber-900/10 text-amber-600 border-l-amber-400';
      case 'success': return 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 border-l-emerald-400';
      default: return 'bg-white dark:bg-slate-900 text-slate-500 border-l-slate-200';
    }
  };

  return (
    <div className={`p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 ${getTypeStyles()} flex gap-4`}>
      <div className="size-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shrink-0 shadow-sm">
        <span className="material-symbols-outlined !text-2xl">
          {notification.type === 'urgent' ? 'notifications_active' : 
           notification.type === 'warning' ? 'schedule' : 
           notification.type === 'success' ? 'check_circle' : 'info'}
        </span>
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-slate-900 dark:text-white leading-tight">{notification.title}</h3>
          <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">{notification.time}</span>
        </div>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">{notification.message}</p>
        
        {notification.imageUrl && (
          <div className="mt-2 w-full h-32 bg-center bg-cover rounded-xl" style={{ backgroundImage: `url(${notification.imageUrl})` }} />
        )}

        {notification.type === 'urgent' && (
          <div className="flex gap-2 pt-1">
            <button className="px-4 py-2 bg-primary text-slate-900 rounded-lg text-xs font-bold shadow-md">Check In</button>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold">View Map</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsScreen;

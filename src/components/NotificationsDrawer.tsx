import React from 'react';
import { X, Bell, Check, Clock, Package, Navigation, CheckCircle2 } from 'lucide-react';
import { AppNotification } from '../types';
import { appStore } from '../services/store';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  userId: string;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  userId
}) => {
  if (!isOpen) return null;

  const userNotifications = notifications.filter(n => n.recipientId === userId || !n.recipientId);

  const handleMarkAll = () => {
    appStore.markAllNotificationsRead(userId);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#315B63]/40 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-warm-surface border-l border-warm h-full shadow-warm-lg flex flex-col">
        {/* Drawer Header */}
        <div className="p-4 border-b border-warm bg-warm-surface-2 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-warm-primary" />
            <h3 className="font-bold text-base text-warm">Notifications</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleMarkAll}
              className="text-xs text-warm-primary hover:opacity-80 font-semibold px-2 py-1 rounded"
            >
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-warm-muted hover:text-warm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-warm-bg">
          {userNotifications.length === 0 ? (
            <div className="text-center py-12 text-warm-muted">
              <Bell className="w-10 h-10 mx-auto mb-2 text-warm-muted opacity-40" />
              <p className="text-xs">No notifications yet.</p>
            </div>
          ) : (
            userNotifications.map(n => (
              <div
                key={n.id}
                onClick={() => appStore.markNotificationAsRead(n.id)}
                className={`p-3.5 rounded-xl border text-xs transition-all cursor-pointer ${
                  n.read ? 'bg-warm-surface-2 border-warm text-warm-muted' : 'bg-warm-primary-soft border-warm-primary text-warm shadow-warm-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-warm">{n.title}</span>
                  <span className="text-[10px] text-warm-muted">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p className="text-warm-muted text-[11px] leading-relaxed">{n.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { appStore } from '../services/store';
import { AppLanguage, OfflineQueueItem } from '../types';
import { getTranslation } from '../utils/i18n';
import { 
  Wifi, 
  WifiOff, 
  CloudOff, 
  RefreshCw, 
  CheckCircle2, 
  Clock, 
  Layers, 
  AlertCircle,
  X
} from 'lucide-react';

interface OfflineSyncBadgeProps {
  language: AppLanguage;
  isSimulatedOffline: boolean;
  offlineQueue: OfflineQueueItem[];
}

export const OfflineSyncBadge: React.FC<OfflineSyncBadgeProps> = ({
  language,
  isSimulatedOffline,
  offlineQueue
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const pendingItems = offlineQueue.filter(q => q.status === 'PENDING');

  const handleManualSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      appStore.flushOfflineQueue();
      setIsSyncing(false);
    }, 800);
  };

  return (
    <>
      <div className="flex items-center gap-1.5">
        {/* Toggle Mode Button */}
        <button
          onClick={() => appStore.toggleOfflineMode()}
          title={isSimulatedOffline ? 'Switch to Online Mode' : 'Simulate Low-Connectivity Rural Mode'}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${
            isSimulatedOffline 
              ? 'bg-warm-surface-3 text-warm border-[var(--btn-bg)] animate-pulse' 
              : 'bg-warm-surface text-warm border-warm hover:bg-warm-surface-2'
          }`}
        >
          {isSimulatedOffline ? (
            <>
              <WifiOff className="w-3.5 h-3.5 text-warm-primary" />
              <span>{getTranslation(language, 'offlineMode', 'Offline Mode')}</span>
            </>
          ) : (
            <>
              <Wifi className="w-3.5 h-3.5 text-warm-primary" />
              <span>{getTranslation(language, 'online', 'Online')}</span>
            </>
          )}
        </button>

        {/* Pending Queue Indicator Pill */}
        {pendingItems.length > 0 && (
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[var(--btn-bg)] text-[#FFFFFF] shadow-warm-sm hover:bg-[var(--btn-hover)] transition-colors"
          >
            <CloudOff className="w-3 h-3" />
            <span>{pendingItems.length} Queued</span>
          </button>
        )}
      </div>

      {/* Offline Queue Drawer / Modal */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#315B63]/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-warm-surface rounded-2xl shadow-warm-lg w-full max-w-md border border-warm overflow-hidden animate-in fade-in zoom-in-95">
            <div className="bg-gradient-modal-rose text-[#FFFFFF] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CloudOff className="w-5 h-5 text-[#EFF6F6]" />
                <div>
                  <h3 className="font-bold text-sm">Offline Local Sync Outbox</h3>
                  <p className="text-[11px] text-[#EFF6F6]/90">
                    {pendingItems.length} action(s) stored locally in browser storage
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-1 rounded-lg bg-[#FFFFFF]/15 hover:bg-[#FFFFFF]/25 text-[#FFFFFF]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-72 overflow-y-auto space-y-2 bg-warm-surface-2">
              {offlineQueue.length === 0 ? (
                <p className="text-xs text-warm-muted text-center py-4">No pending offline items.</p>
              ) : (
                offlineQueue.map(item => (
                  <div key={item.id} className="bg-warm-surface p-3 rounded-xl border border-warm shadow-2xs text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-warm">{item.type.replace(/_/g, ' ')}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        item.status === 'SYNCED' ? 'badge-delivered' : 'badge-pending'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-warm-muted">
                      ID: {item.payload?.requestId || item.payload?.id || item.id}
                    </p>
                    <div className="text-[10px] text-warm-muted">
                      Timestamp: {new Date(item.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 bg-warm-surface border-t border-warm flex justify-between items-center">
              <span className="text-xs text-warm-muted">Auto-syncs when online</span>
              <button
                onClick={handleManualSync}
                disabled={isSyncing || pendingItems.length === 0}
                className="px-4 py-2 btn-brand-primary rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                {isSyncing ? 'Syncing...' : 'Sync Cloud Outbox Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

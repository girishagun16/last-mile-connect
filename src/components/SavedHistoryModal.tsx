import React, { useState, useEffect } from 'react';
import { 
  Bookmark, 
  X, 
  Trash2, 
  Download, 
  ArrowRight, 
  Search, 
  MapPin, 
  Truck, 
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Package
} from 'lucide-react';
import { AppLanguage } from '../types';
import { localHistoryService, SavedBookmark } from '../utils/localHistory';
import { getTranslation } from '../utils/i18n';

interface SavedHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  onSelectBookmark?: (bm: SavedBookmark) => void;
}

export const SavedHistoryModal: React.FC<SavedHistoryModalProps> = ({
  isOpen,
  onClose,
  language,
  onSelectBookmark
}) => {
  const [bookmarks, setBookmarks] = useState<SavedBookmark[]>([]);
  const [search, setSearch] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBookmarks(localHistoryService.getBookmarks());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = bookmarks.filter(b => 
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.pickupLocation.toLowerCase().includes(search.toLowerCase()) ||
    b.dropLocation.toLowerCase().includes(search.toLowerCase()) ||
    b.cargoType.toLowerCase().includes(search.toLowerCase())
  );

  const handleDeleteOne = (id: string) => {
    const updated = localHistoryService.removeBookmark(id);
    setBookmarks(updated);
  };

  const handleClearAll = () => {
    localHistoryService.clearAllBookmarks();
    localHistoryService.clearAllSearchHistory();
    setBookmarks([]);
    setShowClearConfirm(false);
  };

  const handleExportData = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bookmarks, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `last_mile_connect_history_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    } catch (e) {
      console.warn('Export failed', e);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#315B63]/40 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-history-title"
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      <div className="bg-warm-surface text-warm w-full max-w-3xl rounded-3xl shadow-warm-lg border border-warm overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between bg-gradient-modal-rose text-[#FFFFFF]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 text-[#FFFFFF] flex items-center justify-center shadow-inner">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <h2 id="saved-history-title" className="text-base font-bold text-[#FFFFFF] flex items-center gap-2">
                {getTranslation(language, 'saved.title', 'Saved Routes & Quote History')}
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[#FFFFFF]">
                  {bookmarks.length}
                </span>
              </h2>
              <p className="text-xs text-[#EFF6F6]/90">
                {getTranslation(language, 'saved.subtitle', 'Stored locally on your device for quick re-booking')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close saved history"
            className="p-2 rounded-xl text-[#FFFFFF] bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 sm:px-6 border-b border-warm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-warm-surface-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={getTranslation(language, 'common.search', 'Search') + '...'}
              className="w-full text-xs pl-9 pr-4 py-2 bg-warm-surface border border-warm rounded-xl outline-none text-warm"
            />
            <Search className="w-4 h-4 text-warm-muted absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleExportData}
              disabled={bookmarks.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 btn-terracotta-outline disabled:opacity-50 rounded-xl text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              disabled={bookmarks.length === 0}
              className="flex items-center space-x-1.5 px-3 py-2 badge-danger disabled:opacity-50 rounded-xl text-xs font-semibold transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{getTranslation(language, 'saved.clearAll', 'Clear All')}</span>
            </button>
          </div>
        </div>

        {/* Clear Confirmation Prompt */}
        {showClearConfirm && (
          <div className="p-4 badge-danger border-b border-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center space-x-2 text-warm-danger text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{getTranslation(language, 'saved.clearAll', 'Are you sure you want to clear all locally saved routes & searches?')}</span>
            </div>
            <div className="flex items-center space-x-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1.5 text-xs text-warm font-medium"
              >
                {getTranslation(language, 'common.cancel', 'Cancel')}
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="px-3 py-1.5 bg-[var(--danger)] hover:opacity-90 text-[#FFFFFF] rounded-lg text-xs font-bold shadow-sm"
              >
                {getTranslation(language, 'common.confirm', 'Yes, Clear All')}
              </button>
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 bg-warm-bg">
          {filtered.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-2xl border-2 border-dashed border-warm bg-warm-surface">
              <Package className="w-10 h-10 text-warm-muted mx-auto mb-2" />
              <p className="text-sm font-semibold text-warm">
                {bookmarks.length === 0 ? getTranslation(language, 'saved.noBookmarks', 'No saved routes yet') : getTranslation(language, 'saved.noHistory', 'No matches found')}
              </p>
              <p className="text-xs text-warm-muted mt-1 max-w-sm mx-auto">
                {bookmarks.length === 0
                  ? getTranslation(language, 'saved.noBookmarks', 'Use the Freight Estimator or Delivery Booking form to bookmark your recurring routes.')
                  : `No saved items matching "${search}".`}
              </p>
            </div>
          ) : (
            filtered.map(item => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-warm hover:border-warm-primary bg-warm-surface transition-all shadow-warm-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xs font-bold text-warm truncate">
                      {item.title}
                    </h3>
                    <span className="text-[10px] bg-warm-surface-2 text-warm-muted border border-warm px-2 py-0.5 rounded font-mono">
                      {item.approxWeightKg} kg
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs text-warm-muted">
                    <div className="flex items-center space-x-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-warm-primary shrink-0" />
                      <span className="truncate">{item.pickupLocation}</span>
                    </div>
                    <span className="hidden sm:inline text-warm-muted">→</span>
                    <div className="flex items-center space-x-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-warm-danger shrink-0" />
                      <span className="truncate">{item.dropLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-[11px] text-warm-muted">
                    <span>{item.cargoType}</span>
                    <span>•</span>
                    <span>{item.vehicleType}</span>
                    <span>•</span>
                    <span>{new Date(item.savedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-warm shrink-0">
                  <div className="text-right">
                    <p className="text-[10px] text-warm-muted">{getTranslation(language, 'estimator.totalFreight', 'Est. Freight')}</p>
                    <p className="text-sm font-extrabold text-warm-primary font-mono">
                      ₹{item.estimatedPrice.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      onClick={() => handleDeleteOne(item.id)}
                      className="p-2 text-warm-muted hover:text-warm-danger hover:bg-warm-surface-2 rounded-xl transition-colors"
                      title={getTranslation(language, 'common.delete', 'Delete')}
                      aria-label="Remove bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectBookmark) {
                          onSelectBookmark(item);
                        }
                        onClose();
                      }}
                      className="flex items-center space-x-1 px-3 py-2 btn-brand-primary rounded-xl text-xs font-bold transition-colors"
                    >
                      <span>{getTranslation(language, 'saved.bookThisRoute', 'Book This Route')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-warm bg-warm-surface-2 flex items-center justify-between text-xs text-warm-muted">
          <span>{getTranslation(language, 'aboutModal.privacyText', 'Data resides securely in your local browser storage.')}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 btn-terracotta-outline rounded-xl font-semibold"
          >
            {getTranslation(language, 'common.close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};

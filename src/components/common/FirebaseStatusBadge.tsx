import React, { useState } from 'react';
import { Database, Shield } from 'lucide-react';
import { isFirebaseLive } from '../../services/firebase';
import { FirebaseConfigModal } from './FirebaseConfigModal';

export const FirebaseStatusBadge: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700"
        title="View Firebase Backend Status & Rules"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            isFirebaseLive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
          }`}
        />
        <Database className="w-3 h-3 text-neutral-500" />
        <span className="hidden sm:inline">
          {isFirebaseLive ? 'Firebase Live' : 'Firebase Ready'}
        </span>
      </button>

      <FirebaseConfigModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

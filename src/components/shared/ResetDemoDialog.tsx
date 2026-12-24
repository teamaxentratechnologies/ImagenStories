import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useImagenStore } from '../../store/useImagenStore';
import { useToast } from '../ui/Toast';
import { DEMO_DB_STORAGE_KEY } from '../../config/demoConfig';

interface ResetDemoDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResetDemoDialog({ open, onClose }: ResetDemoDialogProps) {
  const resetDemoData = useImagenStore((s) => s.resetDemoData);
  const { showToast } = useToast();

  const handleConfirm = () => {
    const res = resetDemoData({ confirmed: true });
    onClose();
    if (!res.ok) {
      showToast(res.error || 'Demo reset was rejected.');
      return;
    }
    if (res.persisted === false) {
      showToast(
        res.storageWarning || 'Demo reset completed in memory only (browser storage unavailable).'
      );
      return;
    }
    showToast('Imagen Stories demo records were restored to the initial fictional seed.');
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Reset Demo Data"
      subtitle="Confirmation required"
      tone="light"
      maxWidthClass="max-w-md"
    >
      <div className="space-y-5 text-sm text-charcoal-soft leading-relaxed">
        <p>
          This action restores all enquiries, bookings, projects, payment schedules, and
          notifications back to the initial Phase F01.3 fictional seed.
        </p>
        <p className="text-xs bg-ivory-deep/70 border border-charcoal/10 p-3 text-obsidian break-words">
          Only Imagen Stories demo storage (
          <span className="tabular-nums font-medium break-all">{DEMO_DB_STORAGE_KEY}</span>) will be
          reset. Unrelated browser storage and other websites are never affected.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
          <Button variant="outline-dark" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="obsidian" size="sm" onClick={handleConfirm}>
            Confirm Reset
          </Button>
        </div>
      </div>
    </Modal>
  );
}

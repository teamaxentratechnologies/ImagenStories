import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getRoleDefinition, isGuestGalleryRole } from '../../config/roles';
import { ROUTES } from '../../config/routes';
import { useImagenStore } from '../../store/useImagenStore';
import { useToast } from '../ui/Toast';

interface DemoRoleSwitcherProps {
  tone?: 'dark' | 'light';
}

export function DemoRoleSwitcher({ tone = 'dark' }: DemoRoleSwitcherProps) {
  const session = useImagenStore((s) => s.session);
  const users = useImagenStore((s) => s.db.users);
  const deniedTestMode = useImagenStore((s) => s.deniedTestMode);
  const loginAsUserId = useImagenStore((s) => s.loginAsUserId);
  const enterDeniedTestMode = useImagenStore((s) => s.enterDeniedTestMode);
  const exitDeniedTestMode = useImagenStore((s) => s.exitDeniedTestMode);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const isDark = tone === 'dark';
  const currentRole = getRoleDefinition(session?.roleId);

  const handleSelect = (value: string) => {
    if (value === '__denied_test__') {
      enterDeniedTestMode();
      showToast('Entered access-denied guard simulation without mutating your valid session.');
      return;
    }

    exitDeniedTestMode();
    const res = loginAsUserId(value);
    if (!res.ok || !res.data) {
      showToast(res.error || 'Could not switch demo identity.');
      return;
    }

    showToast(`Switched demo identity to ${res.data.displayName}.`);
    if (isGuestGalleryRole(res.data.roleId)) {
      navigate(ROUTES.clientGallery);
    } else if (res.data.roleId === 'customer') {
      navigate(ROUTES.clientHome);
    } else {
      navigate(ROUTES.adminHome);
    }
  };

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={`demo-identity-select-${tone}`}
        className={`block text-[11px] font-medium uppercase tracking-[0.12em] ${
          isDark ? 'text-ivory/65' : 'text-charcoal-soft'
        }`}
      >
        Switch Demo Identity
      </label>
      <select
        id={`demo-identity-select-${tone}`}
        value={deniedTestMode ? '__denied_test__' : session?.userId || ''}
        onChange={(e) => handleSelect(e.target.value)}
        className={`w-full min-h-[44px] px-2.5 py-2 text-xs border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 ${
          isDark
            ? 'bg-obsidian text-ivory border-white/25 hover:border-white/45 focus-visible:outline-champagne focus-visible:border-champagne'
            : 'bg-white text-obsidian border-charcoal/25 hover:border-charcoal/45 focus-visible:outline-champagne-text focus-visible:border-obsidian'
        }`}
      >
        {users.map((u) => {
          const role = getRoleDefinition(u.roleId);
          return (
            <option key={u.id} value={u.id}>
              {u.displayName} ({role?.name || u.roleId})
            </option>
          );
        })}
        <option value="__denied_test__">Simulate Access Denied (Guard Test)</option>
      </select>
      {currentRole && (
        <p
          className={`text-[11px] leading-snug ${isDark ? 'text-ivory/68' : 'text-charcoal-soft'}`}
        >
          Active role: {currentRole.name} (simulated)
        </p>
      )}
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Eye, Heart, Maximize2 } from 'lucide-react';
import { isGuestGalleryRole } from '../../config/roles';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import {
  selectScopedFavourites,
  selectScopedGalleries,
  selectScopedMediaAssets,
} from '../../store/selectors';
import { useImagenStore } from '../../store/useImagenStore';
import { MediaAssetRecord } from '../../types/database';
import { DemoNoticeBanner } from '../../components/shared/DemoNoticeBanner';
import { EmptyState } from '../../components/ui/StateFeedback';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../components/ui/Toast';

type GalleryFilter = 'All' | 'Selected';

export function ClientGalleryPage() {
  const session = useImagenStore((s) => s.session);
  const db = useImagenStore((s) => s.db);
  const toggleFavouritePhoto = useImagenStore((s) => s.toggleFavouritePhoto);
  const { showToast } = useToast();

  const activeUserId = session?.userId ?? null;
  const [filterState, setFilterState] = useState<{ userId: string | null; value: GalleryFilter }>({
    userId: activeUserId,
    value: 'All',
  });
  const [lightboxState, setLightboxState] = useState<{
    userId: string | null;
    asset: MediaAssetRecord | null;
  }>({
    userId: activeUserId,
    asset: null,
  });

  // Automatically scope filter/lightbox to the active demo identity so stale records never linger.
  const filter: GalleryFilter = filterState.userId === activeUserId ? filterState.value : 'All';
  const lightboxAsset: MediaAssetRecord | null =
    lightboxState.userId === activeUserId ? lightboxState.asset : null;

  const setFilter = (value: GalleryFilter) => setFilterState({ userId: activeUserId, value });
  const setLightboxAsset = (asset: MediaAssetRecord | null) =>
    setLightboxState({ userId: activeUserId, asset });

  useDocumentMeta({
    title: 'Proofing Gallery (Demo) | Imagen Stories',
    description: 'Scoped proofing gallery backed by the centralized mock database.',
  });

  const isGuest = isGuestGalleryRole(session?.roleId);
  const canFavourite = session?.roleId === 'customer';

  const galleries = selectScopedGalleries(db, session);
  const assets = selectScopedMediaAssets(db, session);
  const favourites = selectScopedFavourites(db, session);

  const galleryByProjectId = useMemo(() => {
    const map = new Map<string, string>();
    galleries.forEach((g) => map.set(g.projectId, g.id));
    return map;
  }, [galleries]);

  const favouriteAssetIds = useMemo(() => new Set(favourites.map((f) => f.assetId)), [favourites]);

  const visibleAssets = useMemo(() => {
    if (filter === 'Selected' && !isGuest) {
      return assets.filter((asset) => favouriteAssetIds.has(asset.id));
    }
    return assets;
  }, [assets, favouriteAssetIds, filter, isGuest]);

  const handleToggleFavourite = (asset: MediaAssetRecord) => {
    if (!canFavourite) {
      showToast('Favourites can only be updated by the owning customer demo account.');
      return;
    }
    const galleryId = asset.projectId ? galleryByProjectId.get(asset.projectId) : undefined;
    if (!galleryId) {
      showToast('No matching owned gallery found for this asset.');
      return;
    }
    const res = toggleFavouritePhoto(galleryId, asset.id);
    if (!res.ok) {
      showToast(res.error || 'Could not update album selection.');
      return;
    }
    const memorySuffix = res.persisted === false ? ' (memory only — browser storage failed)' : '';
    showToast(
      res.data
        ? `Added ${asset.filename} to album picks${memorySuffix || ' (shared mock DB)'}.`
        : `Removed ${asset.filename} from album picks${memorySuffix}.`
    );
  };

  if (galleries.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian">Proofing Gallery</h1>
        <EmptyState
          title="No gallery available for this identity"
          description={
            isGuest
              ? 'No active, non-expired shared gallery is currently assigned to this guest viewer.'
              : 'This demo account does not have any assigned proofing galleries.'
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {isGuest ? (
        <DemoNoticeBanner
          label="Read-Only Guest Access"
          message="Guest Gallery Viewer is strictly limited to explicitly shared frames. Overview, Deliverables, Timeline, Payments, Admin tools, and album selection edits are blocked."
        />
      ) : (
        <DemoNoticeBanner
          label="Isolated Demo Gallery"
          message="Showing only replaceable placeholder assets linked to your visible galleries in the shared mock database."
        />
      )}

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-champagne-text">
            {isGuest ? 'Shared Gallery · Read-Only Preview' : 'Proofing Gallery · Shared DB'}
          </p>
          <h1 className="font-serif-display text-3xl md:text-4xl text-obsidian mt-1">
            {galleries.length === 1 ? galleries[0].title : 'Visible Proofing Galleries'}
          </h1>
        </div>
        <p className="text-sm text-charcoal-soft tabular-nums flex items-center gap-2">
          {isGuest ? (
            <>
              <Eye className="w-4 h-4 text-champagne-text" />
              <span>{assets.length} shared placeholder frames (read-only)</span>
            </>
          ) : (
            <span>
              <span className="font-medium text-obsidian">{favourites.length}</span> of{' '}
              {assets.length} frames selected
            </span>
          )}
        </p>
      </div>

      {!isGuest && (
        <div
          role="group"
          aria-label="Filter proofing gallery"
          className="flex flex-wrap items-center gap-2 border-b border-charcoal/10 pb-4"
        >
          {(['All', 'Selected'] as GalleryFilter[]).map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                aria-pressed={active}
                type="button"
                onClick={() => setFilter(item)}
                className={`min-h-[44px] sm:min-h-[40px] px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-obsidian text-ivory'
                    : 'text-charcoal-soft hover:text-obsidian hover:bg-ivory-deep'
                }`}
              >
                {item === 'Selected'
                  ? `Selected (${favourites.length})`
                  : `All Frames (${assets.length})`}
              </button>
            );
          })}
        </div>
      )}

      {visibleAssets.length === 0 ? (
        <div className="bg-white border border-charcoal/10 p-12 text-center">
          <p className="font-serif-display text-2xl text-obsidian">No frames in this view yet</p>
          <p className="text-sm text-charcoal-soft mt-2">
            Switch to All Frames and select the heart icon to save album picks for your account.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleAssets.map((asset) => {
            const isSelected = favouriteAssetIds.has(asset.id);
            const owningGallery = asset.projectId
              ? galleries.find((g) => g.projectId === asset.projectId)
              : undefined;
            return (
              <article key={asset.id} className="bg-white border border-charcoal/10 group">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setLightboxAsset(asset)}
                    className="w-full block cursor-pointer"
                    aria-label={`Inspect ${asset.filename}`}
                  >
                    <MediaFrame
                      src={asset.demoUrl}
                      alt={asset.altText}
                      aspectClass="aspect-[4/3]"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackTitle={asset.filename}
                    />
                  </button>
                  {canFavourite && (
                    <button
                      type="button"
                      onClick={() => handleToggleFavourite(asset)}
                      aria-label={
                        isSelected
                          ? `Remove ${asset.filename} from album selection`
                          : `Select ${asset.filename} for album`
                      }
                      aria-pressed={isSelected}
                      className={`absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-champagne text-obsidian'
                          : 'bg-obsidian/75 text-ivory hover:bg-obsidian'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isSelected ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-charcoal-soft truncate">
                      {owningGallery?.title || asset.projectId} · Replaceable Demo
                    </p>
                    <p className="text-sm font-medium text-obsidian mt-1 truncate">
                      {asset.filename}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxAsset(asset)}
                    aria-label={`Open fullscreen ${asset.filename}`}
                    className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-charcoal-soft hover:text-obsidian cursor-pointer shrink-0"
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        open={Boolean(lightboxAsset)}
        onClose={() => setLightboxAsset(null)}
        title={lightboxAsset?.filename}
        subtitle={
          lightboxAsset
            ? `Owner: ${lightboxAsset.ownerCustomerId || 'Demo'} · Replaceable placeholder asset`
            : undefined
        }
        tone="dark"
      >
        {lightboxAsset && (
          <div className="space-y-5">
            <MediaFrame
              src={lightboxAsset.demoUrl}
              alt={lightboxAsset.altText}
              aspectClass="aspect-[16/10]"
              fallbackTitle={lightboxAsset.filename}
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm text-ivory/80">{lightboxAsset.altText}</p>
              {canFavourite && (
                <button
                  type="button"
                  onClick={() => handleToggleFavourite(lightboxAsset)}
                  aria-pressed={favouriteAssetIds.has(lightboxAsset.id)}
                  className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    favouriteAssetIds.has(lightboxAsset.id)
                      ? 'bg-champagne text-obsidian'
                      : 'bg-white/10 text-ivory hover:bg-white/20'
                  }`}
                >
                  <Heart
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 ${
                      favouriteAssetIds.has(lightboxAsset.id) ? 'fill-current' : ''
                    }`}
                  />
                  {favouriteAssetIds.has(lightboxAsset.id)
                    ? 'Selected for Album'
                    : 'Select for Album'}
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import {
  db,
  OperationType,
  handleFirestoreError,
  normalizeTimestamps,
  uploadImageAsset,
} from './firebase';
import { MusicRelease, ReleaseFormData, ReleaseStatus } from '../types/music';

const API_BASE = '/api/music';
const COLLECTION_NAME = 'music_releases';

export function notifyReleaseChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('aura:music-release-updated'));
    try {
      localStorage.setItem('aura_music_release_updated_at', Date.now().toString());
    } catch {
      // ignore
    }
  }
}

function buildMusicPayload(data: Partial<MusicRelease>, id: string, userId?: string | null, isCreate = false) {
  const base: Record<string, any> = {
    id,
    release_title: String(data.release_title || '').slice(0, 200),
    track_title: String(data.track_title || '').slice(0, 200),
    artist: String(data.artist || '').slice(0, 200),
    featuring_artist: data.featuring_artist ? String(data.featuring_artist).slice(0, 200) : null,
    version: data.version ? String(data.version).slice(0, 100) : null,
    genre: String(data.genre || 'Electronic').slice(0, 100),
    language: String(data.language || 'Instrumental').slice(0, 100),
    release_type: data.release_type || 'single',
    artwork_url: String(data.artwork_url || '').slice(0, 350000),
    artwork_storage_path: data.artwork_storage_path ? String(data.artwork_storage_path).slice(0, 500) : null,
    audio_url: String(data.audio_url || '').slice(0, 2000),
    audio_storage_path: data.audio_storage_path ? String(data.audio_storage_path).slice(0, 500) : null,
    release_date: String(data.release_date || new Date().toISOString().split('T')[0]).slice(0, 30),
    release_time: data.release_time ? String(data.release_time).slice(0, 30) : null,
    timezone: String(data.timezone || 'Asia/Kolkata').slice(0, 60),
    catalog_number: data.catalog_number ? String(data.catalog_number).slice(0, 100) : null,
    isrc: data.isrc ? String(data.isrc).slice(0, 60) : null,
    upc_ean: data.upc_ean ? String(data.upc_ean).slice(0, 60) : null,
    label: String(data.label || 'Aura Music Studio').slice(0, 150),
    copyright_owner: String(data.copyright_owner || 'Aura Music Studio').slice(0, 150),
    publishing_info: data.publishing_info ? String(data.publishing_info).slice(0, 500) : null,
    c_line: String(data.c_line || 'Aura Music Studio').slice(0, 150),
    p_line: String(data.p_line || 'Aura Music Studio').slice(0, 150),
    youtube_url: data.youtube_url ? String(data.youtube_url).slice(0, 500) : null,
    youtube_music_url: data.youtube_music_url ? String(data.youtube_music_url).slice(0, 500) : null,
    spotify_url: data.spotify_url ? String(data.spotify_url).slice(0, 500) : null,
    apple_music_url: data.apple_music_url ? String(data.apple_music_url).slice(0, 500) : null,
    amazon_music_url: data.amazon_music_url ? String(data.amazon_music_url).slice(0, 500) : null,
    soundcloud_url: data.soundcloud_url ? String(data.soundcloud_url).slice(0, 500) : null,
    deezer_url: data.deezer_url ? String(data.deezer_url).slice(0, 500) : null,
    tidal_url: data.tidal_url ? String(data.tidal_url).slice(0, 500) : null,
    other_url: data.other_url ? String(data.other_url).slice(0, 500) : null,
    description: data.description ? String(data.description).slice(0, 5000) : null,
    status: data.status || 'draft',
    scheduled_for: data.scheduled_for ? String(data.scheduled_for).slice(0, 60) : null,
    created_by: userId ? String(userId).slice(0, 128) : (data.created_by || null),
    updated_at: serverTimestamp(),
  };

  if (isCreate) {
    base.created_at = serverTimestamp();
  }
  return base;
}

export const musicService = {
  async getPublishedReleases(): Promise<MusicRelease[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        where('status', '==', 'published')
      );
      const snap = await getDocs(q);
      const now = new Date();
      const releases = snap.docs
        .map((d) => normalizeTimestamps(d.data()) as MusicRelease)
        .filter((r) => !r.scheduled_for || new Date(r.scheduled_for) <= now)
        .sort((a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());
      return releases;
    } catch (err) {
      console.warn('Firestore published releases query fallback:', err);
    }

    try {
      const res = await fetch(`${API_BASE}/releases`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.error('Failed to fetch published releases:', err);
    }

    return [];
  },

  async getReleaseById(id: string): Promise<MusicRelease | null> {
    const path = `${COLLECTION_NAME}/${id}`;
    try {
      const snap = await getDoc(doc(db, COLLECTION_NAME, id));
      if (snap.exists()) {
        return normalizeTimestamps(snap.data()) as MusicRelease;
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch {
        // fallback to server route below
      }
    }

    try {
      const res = await fetch(`${API_BASE}/releases/${id}`);
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.error('Failed to fetch release by ID:', err);
    }

    return null;
  },

  async getAllReleasesAdmin(): Promise<MusicRelease[]> {
    try {
      const q = query(collection(db, COLLECTION_NAME), orderBy('created_at', 'desc'));
      const snap = await getDocs(q);
      return snap.docs.map((d) => normalizeTimestamps(d.data()) as MusicRelease);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, COLLECTION_NAME);
    }
  },

  async createRelease(data: ReleaseFormData, userId?: string | null): Promise<MusicRelease> {
    const id = uuidv4();
    const path = `${COLLECTION_NAME}/${id}`;
    const firestorePayload = buildMusicPayload(data, id, userId, true);

    try {
      await setDoc(doc(db, COLLECTION_NAME, id), firestorePayload);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }

    const nowIso = new Date().toISOString();
    const created: MusicRelease = {
      ...(firestorePayload as any),
      created_at: nowIso,
      updated_at: nowIso,
    };

    // Sync local server cache silently if available
    fetch(`${API_BASE}/releases`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(created),
    }).catch(() => {});

    notifyReleaseChanged();
    return created;
  },

  async updateRelease(id: string, updates: Partial<MusicRelease>): Promise<MusicRelease> {
    const path = `${COLLECTION_NAME}/${id}`;
    const docRef = doc(db, COLLECTION_NAME, id);

    let existingData: MusicRelease | null = null;
    let rawCreatedAt: unknown = null;
    try {
      const snap = await getDoc(docRef);
      if (!snap.exists()) {
        throw new Error('Release not found');
      }
      const rawData = snap.data();
      rawCreatedAt = rawData?.created_at || null;
      existingData = normalizeTimestamps(rawData) as MusicRelease;
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, path);
    }

    const merged = { ...existingData, ...updates };
    const fullPayload = buildMusicPayload(merged, id, existingData?.created_by || null, false);

    try {
      await updateDoc(docRef, {
        ...fullPayload,
        created_at: rawCreatedAt || serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }

    const updatedResult: MusicRelease = {
      ...(merged as MusicRelease),
      id,
      updated_at: new Date().toISOString(),
    };

    fetch(`${API_BASE}/releases/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedResult),
    }).catch(() => {});

    notifyReleaseChanged();
    return updatedResult;
  },

  async deleteRelease(id: string): Promise<void> {
    const path = `${COLLECTION_NAME}/${id}`;
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }

    fetch(`${API_BASE}/releases/${id}`, {
      method: 'DELETE',
    }).catch(() => {});

    notifyReleaseChanged();
  },

  async updateStatus(id: string, status: ReleaseStatus, scheduledFor?: string | null): Promise<MusicRelease> {
    return this.updateRelease(id, {
      status,
      scheduled_for: scheduledFor !== undefined ? scheduledFor : null,
    });
  },

  async duplicateRelease(release: MusicRelease, userId?: string | null): Promise<MusicRelease> {
    const duplicateData: ReleaseFormData = {
      release_title: `${release.release_title} (Copy)`,
      track_title: release.track_title,
      artist: release.artist,
      featuring_artist: release.featuring_artist || undefined,
      version: release.version ? `${release.version} (Copy)` : undefined,
      genre: release.genre,
      language: release.language,
      release_type: release.release_type,
      artwork_url: release.artwork_url,
      artwork_storage_path: release.artwork_storage_path || undefined,
      audio_url: release.audio_url,
      audio_storage_path: release.audio_storage_path || undefined,
      release_date: new Date().toISOString().split('T')[0],
      release_time: release.release_time || undefined,
      timezone: release.timezone || 'Asia/Kolkata',
      catalog_number: release.catalog_number ? `${release.catalog_number}-COPY` : undefined,
      isrc: undefined,
      upc_ean: undefined,
      label: release.label,
      copyright_owner: release.copyright_owner,
      publishing_info: release.publishing_info || undefined,
      c_line: release.c_line,
      p_line: release.p_line,
      youtube_url: release.youtube_url || undefined,
      youtube_music_url: release.youtube_music_url || undefined,
      spotify_url: release.spotify_url || undefined,
      apple_music_url: release.apple_music_url || undefined,
      amazon_music_url: release.amazon_music_url || undefined,
      soundcloud_url: release.soundcloud_url || undefined,
      deezer_url: release.deezer_url || undefined,
      tidal_url: release.tidal_url || undefined,
      other_url: release.other_url || undefined,
      description: release.description || undefined,
      status: 'draft',
      scheduled_for: null,
    };

    return this.createRelease(duplicateData, userId);
  },

  async uploadArtwork(file: File): Promise<{ publicUrl: string; storagePath: string }> {
    return uploadImageAsset(file, 'artwork', 1000, 1000, 280000);
  },

  async uploadAudio(file: File): Promise<{ publicUrl: string; storagePath: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'audio');

    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to upload audio file');
    }

    return await res.json();
  },
};

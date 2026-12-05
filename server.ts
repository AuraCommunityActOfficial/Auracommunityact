import express from 'express';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import multer from 'multer';
import * as dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { v4 as uuidv4 } from 'uuid';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

// Local storage database file path for music releases fallback
const DATA_DIR = path.join(process.cwd(), 'data');
const RELEASES_FILE = path.join(DATA_DIR, 'music_releases.json');

if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('Failed to create data dir', e);
  }
}

if (!fs.existsSync(RELEASES_FILE)) {
  try {
    fs.writeFileSync(RELEASES_FILE, JSON.stringify([]), 'utf8');
  } catch (e) {
    console.error('Failed to create releases file', e);
  }
}

function readLocalReleases(): any[] {
  try {
    if (fs.existsSync(RELEASES_FILE)) {
      const data = fs.readFileSync(RELEASES_FILE, 'utf8');
      return JSON.parse(data || '[]');
    }
  } catch (e) {
    console.error('Error reading local releases:', e);
  }
  return [];
}

function writeLocalReleases(releases: any[]): void {
  try {
    fs.writeFileSync(RELEASES_FILE, JSON.stringify(releases, null, 2), 'utf8');
  } catch (e) {
    console.error('Error writing local releases:', e);
  }
}

// Background Task: Auto-publish scheduled releases whose release time has arrived
async function checkAndPublishScheduledReleases() {
  const now = new Date();
  const localReleases = readLocalReleases();
  let changedLocal = false;
  for (const rel of localReleases) {
    if (rel.status === 'scheduled' && rel.scheduled_for) {
      const schedTime = new Date(rel.scheduled_for);
      if (schedTime <= now) {
        rel.status = 'published';
        rel.updated_at = now.toISOString();
        changedLocal = true;
        console.log(`[Scheduler] Auto-published release: "${rel.release_title}" (${rel.id})`);
      }
    }
  }
  if (changedLocal) {
    writeLocalReleases(localReleases);
  }
}

// Run auto-publisher every 20 seconds
setInterval(checkAndPublishScheduledReleases, 20000);

app.use(cors());
app.use(express.json());

// Set up multer for file uploads (in-memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
});

// API Routes

app.post(
  '/api/ai/generate',
  (req, res, next) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ error: 'File upload error', details: err.message });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      const apiKey = process.env.KITS_AI_API_KEY?.trim() || process.env.GEMINI_API_KEY?.trim();
      if (!apiKey) {
        return res.status(500).json({ error: 'Aura AI is temporarily unavailable (Missing API Key)' });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      let messages: any[] = [];
      if (req.body.messages) {
        try {
          messages = JSON.parse(req.body.messages);
        } catch (e) {
          console.error('Failed to parse messages');
        }
      }

      const latestMessage = req.body.message || '';
      const file = req.file;

      const systemInstruction = `You are Aura AI, your intelligent assistant for the Aura Community ACT ecosystem.
Owner: Shaan Mohammad.
Aura Community ACT: Ecosystem of projects, community, support.
Aura Learning: Education platform, videos, books.
Aura Play: Gaming platform, game listings, downloads.
Other projects: Aura Studio, Aura Store, Aura Movie, Aura Search, Aura Arrow, Aura Esport, Aura Hub.

Guidelines:
1. Use the Aura Knowledge Base first for Aura-related questions. Give detailed, accurate answers.
2. Never invent Aura-specific information. If unavailable, say it is not currently confirmed.
3. For technical problems, provide step-by-step solutions. Analyze screenshots if provided.
4. Support general questions too (Programming, Tech, Education, etc.).
5. Automatically respond in the user's language (Hindi, Hinglish, English). Example: If user asks in Hinglish, reply in Hinglish.`;

      const contents: any[] = messages.map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

      const latestParts: any[] = [];
      if (latestMessage) {
        latestParts.push({ text: latestMessage });
      }

      if (file) {
        latestParts.push({
          inlineData: {
            data: file.buffer.toString('base64'),
            mimeType: file.mimetype,
          },
        });
      }

      if (latestParts.length > 0) {
        contents.push({ role: 'user', parts: latestParts });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents,
        config: {
          systemInstruction: { parts: [{ text: systemInstruction }] },
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({
        error: 'Failed to generate response. Please try again.',
        details: error.message,
      });
    }
  }
);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// ==========================================
// AURA MUSIC STUDIO LOCAL & UPLOAD API ROUTES
// ==========================================

// 1. Get Releases (Admin or Public)
app.get('/api/music/releases', async (req, res) => {
  const isAdmin = req.query.admin === 'true';
  const now = new Date();

  let releases = readLocalReleases();

  let changed = false;
  for (const rel of releases) {
    if (rel.status === 'scheduled' && rel.scheduled_for && new Date(rel.scheduled_for) <= now) {
      rel.status = 'published';
      rel.updated_at = now.toISOString();
      changed = true;
    }
  }
  if (changed) writeLocalReleases(releases);

  if (!isAdmin) {
    releases = releases.filter((r) => r.status === 'published');
    releases.sort((a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());
  } else {
    releases.sort(
      (a, b) =>
        new Date(b.created_at || b.updated_at).getTime() -
        new Date(a.created_at || a.updated_at).getTime()
    );
  }

  return res.json(releases);
});

// 2. Get Single Release by ID
app.get('/api/music/releases/:id', async (req, res) => {
  const { id } = req.params;
  const now = new Date();

  const releases = readLocalReleases();
  const found = releases.find((r) => r.id === id);
  if (!found) {
    return res.status(404).json({ error: 'Release not found' });
  }

  if (found.status === 'scheduled' && found.scheduled_for && new Date(found.scheduled_for) <= now) {
    found.status = 'published';
    writeLocalReleases(releases);
  }

  return res.json(found);
});

// 3. Create Release (Admin)
app.post('/api/music/releases', async (req, res) => {
  try {
    const releaseData = {
      id: req.body.id || uuidv4(),
      release_title: req.body.release_title,
      track_title: req.body.track_title,
      artist: req.body.artist,
      featuring_artist: req.body.featuring_artist || null,
      version: req.body.version || null,
      genre: req.body.genre,
      language: req.body.language,
      release_type: req.body.release_type || 'single',
      artwork_url: req.body.artwork_url,
      artwork_storage_path: req.body.artwork_storage_path || null,
      audio_url: req.body.audio_url,
      audio_storage_path: req.body.audio_storage_path || null,
      release_date: req.body.release_date,
      release_time: req.body.release_time || null,
      timezone: req.body.timezone || 'Asia/Kolkata',
      catalog_number: req.body.catalog_number || null,
      isrc: req.body.isrc || null,
      upc_ean: req.body.upc_ean || null,
      label: req.body.label || 'Aura Music Studio',
      copyright_owner: req.body.copyright_owner || 'Aura Music Studio',
      publishing_info: req.body.publishing_info || null,
      c_line: req.body.c_line || 'Aura Music Studio',
      p_line: req.body.p_line || 'Aura Music Studio',
      youtube_url: req.body.youtube_url || null,
      youtube_music_url: req.body.youtube_music_url || null,
      spotify_url: req.body.spotify_url || null,
      apple_music_url: req.body.apple_music_url || null,
      amazon_music_url: req.body.amazon_music_url || null,
      soundcloud_url: req.body.soundcloud_url || null,
      deezer_url: req.body.deezer_url || null,
      tidal_url: req.body.tidal_url || null,
      other_url: req.body.other_url || null,
      description: req.body.description || null,
      status: req.body.status || 'draft',
      scheduled_for: req.body.scheduled_for || null,
      created_by: req.body.created_by || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const localReleases = readLocalReleases();
    localReleases.unshift(releaseData);
    writeLocalReleases(localReleases);

    return res.status(201).json(releaseData);
  } catch (err: any) {
    console.error('Error creating release:', err);
    return res.status(500).json({ error: err.message || 'Failed to create release' });
  }
});

// 4. Update Release (Admin)
app.put('/api/music/releases/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = {
      ...req.body,
      updated_at: new Date().toISOString(),
    };

    const localReleases = readLocalReleases();
    const index = localReleases.findIndex((r) => r.id === id);
    let updatedObj = null;
    if (index !== -1) {
      localReleases[index] = { ...localReleases[index], ...updates };
      updatedObj = localReleases[index];
      writeLocalReleases(localReleases);
    }

    if (!updatedObj) {
      return res.status(404).json({ error: 'Release not found' });
    }

    return res.json(updatedObj);
  } catch (err: any) {
    console.error('Error updating release:', err);
    return res.status(500).json({ error: err.message || 'Failed to update release' });
  }
});

// 5. Delete Release (Admin)
app.delete('/api/music/releases/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const localReleases = readLocalReleases();
    const filtered = localReleases.filter((r) => r.id !== id);
    writeLocalReleases(filtered);

    return res.json({ success: true, message: 'Release deleted successfully' });
  } catch (err: any) {
    console.error('Error deleting release:', err);
    return res.status(500).json({ error: err.message || 'Failed to delete release' });
  }
});

// 6. Direct Static Upload Proxy (Artwork / Audio)
app.post(
  '/api/music/upload',
  (req, res, next) => {
    upload.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ error: 'File upload error: ' + err.message });
      }
      next();
    });
  },
  async (req, res) => {
    try {
      const file = req.file;
      const fileType = (req.body.type || 'artwork').replace(/[^a-zA-Z0-9_-]/g, '');

      if (!file) {
        return res.status(400).json({ error: 'No file provided' });
      }

      const fileExt =
        path.extname(file.originalname).replace('.', '') ||
        (fileType === 'artwork' || fileType === 'projects' || fileType === 'mission-gta'
          ? 'jpg'
          : 'mp3');
      const fileName = `${uuidv4()}.${fileExt}`;

      const localUploadsDir = path.join(process.cwd(), 'public', 'uploads', fileType);
      if (!fs.existsSync(localUploadsDir)) {
        fs.mkdirSync(localUploadsDir, { recursive: true });
      }
      const localFilePath = path.join(localUploadsDir, fileName);
      fs.writeFileSync(localFilePath, file.buffer);

      const publicUrl = `/uploads/${fileType}/${fileName}`;
      return res.json({
        publicUrl,
        storagePath: `local/${fileType}/${fileName}`,
      });
    } catch (err: any) {
      console.error('Upload Error:', err);
      return res.status(500).json({ error: err.message || 'Upload failed' });
    }
  }
);

// Global error handler for API routes
app.use('/api', (err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('API Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

async function startServer() {
  // Explicitly serve /.well-known/discord as exact plain text without authentication
  app.get('/.well-known/discord', (req, res) => {
    const prodFile = path.join(process.cwd(), 'dist', '.well-known', 'discord');
    const pubFile = path.join(process.cwd(), 'public', '.well-known', 'discord');
    const targetFile = fs.existsSync(prodFile) ? prodFile : pubFile;
    if (fs.existsSync(targetFile)) {
      res.type('text/plain; charset=utf-8');
      return res.send(fs.readFileSync(targetFile, 'utf8'));
    }
    return res.status(404).type('text/plain').send('Not Found');
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath, { dotfiles: 'allow' }));
    app.get('*', (req, res) => {
      const notFoundPage = path.join(distPath, '404.html');
      if (fs.existsSync(notFoundPage)) {
        return res.status(404).sendFile(notFoundPage);
      }
      return res.status(404).sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

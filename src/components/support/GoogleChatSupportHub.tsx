import React, { useState, useEffect, useCallback } from 'react';
import {
  MessageSquare,
  Plus,
  Send,
  RefreshCw,
  Trash2,
  Users,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  Smile,
  ShieldAlert,
  Sparkles,
  Info,
  HelpCircle,
  X,
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { initAuth, getAccessToken, FIREBASE_PROJECT_ID } from '../../lib/firebase';
import {
  googleChatService,
  GoogleChatSpace,
  GoogleChatMessage,
  GoogleChatMembership,
  GoogleChatApiError,
  CHAT_CONSOLE_CONFIG_URL,
  CHAT_APP_NOT_FOUND_MESSAGE,
} from '../../lib/googleChatService';

const SUPPORT_TEMPLATES = [
  {
    label: 'Account & Membership Help',
    subject: 'Aura Support — Account & Membership',
    message:
      'Hello Aura Support Team,\n\nI need assistance regarding my Aura Community ACT account / membership application status. Could someone help review my profile?',
  },
  {
    label: 'Technical & 3D WebGL Support',
    subject: 'Aura Support — Technical Issue',
    message:
      'Hello Aura Support Team,\n\nI am experiencing a technical issue on the platform and would appreciate troubleshooting steps.',
  },
  {
    label: 'Aura Music Studio Inquiry',
    subject: 'Aura Support — Music Studio',
    message:
      'Hello Aura Music Studio Team,\n\nI have a question regarding an official audio release / streaming playback.',
  },
  {
    label: 'Mission GTA Mobile Porting',
    subject: 'Aura Support — Mission GTA Mobile',
    message:
      'Hello Aura Dev Team,\n\nI have a question about Snapdragon performance benchmarks and Mission GTA Mobile updates.',
  },
];

const QUICK_REACTIONS = ['👍', '❤️', '🔥', '🚀', '🎉'];

type PendingConfirmation =
  | {
      type: 'create_space';
      title: string;
      description: string;
      spaceNameInput: string;
      spaceDetailsInput: string;
      initialMessage?: string;
    }
  | {
      type: 'send_message';
      title: string;
      description: string;
      space: GoogleChatSpace;
      messageText: string;
    }
  | {
      type: 'delete_message';
      title: string;
      description: string;
      message: GoogleChatMessage;
    }
  | {
      type: 'delete_space';
      title: string;
      description: string;
      space: GoogleChatSpace;
    }
  | {
      type: 'add_reaction';
      title: string;
      description: string;
      message: GoogleChatMessage;
      emoji: string;
    };

export default function GoogleChatSupportHub() {
  const { user, accessToken, connectGoogleChat } = useAuth();
  const [needsAuth, setNeedsAuth] = useState<boolean>(!accessToken);
  const [token, setToken] = useState<string | null>(accessToken);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [spaces, setSpaces] = useState<GoogleChatSpace[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<GoogleChatSpace | null>(null);
  const [messages, setMessages] = useState<GoogleChatMessage[]>([]);
  const [members, setMembers] = useState<GoogleChatMembership[]>([]);

  const [loadingSpaces, setLoadingSpaces] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [executingAction, setExecutingAction] = useState(false);

  const [chatApiError, setChatApiError] = useState<{
    message: string;
    isChatAppNotConfigured: boolean;
    isWorkspaceAccountRequired: boolean;
  } | null>(null);

  // Create Space Modal state
  const [showCreateSpaceModal, setShowCreateSpaceModal] = useState(false);
  const [newSpaceName, setNewSpaceName] = useState('Aura Help & Support Ticket');
  const [newSpaceDescription, setNewSpaceDescription] = useState(
    'Official Aura Community ACT Help & Support channel via Google Chat'
  );
  const [newSpaceInitialMessage, setNewSpaceInitialMessage] = useState('');

  // Composer state
  const [draftMessage, setDraftMessage] = useState('');
  const [showMembersDrawer, setShowMembersDrawer] = useState(false);
  const [showPrerequisites, setShowPrerequisites] = useState(true);

  // Mandatory User Confirmation Dialog state for mutating/destructive operations
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmation | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (_authUser, cachedToken) => {
        setToken(cachedToken);
        setNeedsAuth(false);
      },
      () => {
        setToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (accessToken) {
      setToken(accessToken);
      setNeedsAuth(false);
    }
  }, [accessToken]);

  const handleApiError = useCallback((err: unknown) => {
    if (err instanceof GoogleChatApiError) {
      if (err.isUnauthorized) {
        setNeedsAuth(true);
        setToken(null);
        toast.error('Please sign in with Google to authorize Google Chat access.');
        return;
      }
      setChatApiError({
        message: err.isChatAppNotConfigured ? CHAT_APP_NOT_FOUND_MESSAGE : err.rawMessage,
        isChatAppNotConfigured: err.isChatAppNotConfigured,
        isWorkspaceAccountRequired: err.isWorkspaceAccountRequired,
      });
      if (!err.isChatAppNotConfigured) {
        toast.error(err.rawMessage);
      }
    } else if (err instanceof Error) {
      setChatApiError({
        message: err.message,
        isChatAppNotConfigured: err.message.toLowerCase().includes('google chat app not found'),
        isWorkspaceAccountRequired: false,
      });
      toast.error(err.message);
    }
  }, []);

  const fetchSpaces = useCallback(
    async (activeToken?: string | null) => {
      const currentToken = activeToken || token || (await getAccessToken());
      if (!currentToken) {
        setNeedsAuth(true);
        return;
      }
      setLoadingSpaces(true);
      setChatApiError(null);
      try {
        const list = await googleChatService.listSpaces(currentToken);
        setSpaces(list);
        if (list.length > 0 && !selectedSpace) {
          setSelectedSpace(list[0]);
        }
      } catch (err) {
        handleApiError(err);
      } finally {
        setLoadingSpaces(false);
      }
    },
    [token, selectedSpace, handleApiError]
  );

  const fetchSpaceDetails = useCallback(
    async (space: GoogleChatSpace, activeToken?: string | null) => {
      const currentToken = activeToken || token || (await getAccessToken());
      if (!currentToken) {
        setNeedsAuth(true);
        return;
      }
      setLoadingMessages(true);
      setChatApiError(null);
      try {
        const [msgList, memList] = await Promise.all([
          googleChatService.listMessages(currentToken, space.name),
          googleChatService.listMembers(currentToken, space.name).catch(() => []),
        ]);
        setMessages(msgList);
        setMembers(memList);
      } catch (err) {
        handleApiError(err);
      } finally {
        setLoadingMessages(false);
      }
    },
    [token, handleApiError]
  );

  useEffect(() => {
    if (token && !needsAuth) {
      fetchSpaces(token);
    }
  }, [token, needsAuth, fetchSpaces]);

  useEffect(() => {
    if (selectedSpace && token && !needsAuth) {
      fetchSpaceDetails(selectedSpace, token);
    }
  }, [selectedSpace, token, needsAuth, fetchSpaceDetails]);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setChatApiError(null);
    try {
      const result = await connectGoogleChat();
      if (result?.accessToken) {
        setToken(result.accessToken);
        setNeedsAuth(false);
        toast.success('Connected to Google Chat!');
        await fetchSpaces(result.accessToken);
      }
    } catch (err: any) {
      if (err?.code !== 'auth/popup-closed-by-user') {
        toast.error(err?.message || 'Google Sign-In failed');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Request Confirmation Helpers (Mandatory before mutating user data)
  const requestCreateSpaceConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpaceName.trim()) {
      toast.error('Please enter a support space name');
      return;
    }
    setPendingConfirm({
      type: 'create_space',
      title: 'Confirm Creating Google Chat Space',
      description: `Create a new Google Chat space named "${newSpaceName.trim()}"${
        newSpaceInitialMessage.trim() ? ' and post your initial support inquiry' : ''
      } in your Google Chat account?`,
      spaceNameInput: newSpaceName.trim(),
      spaceDetailsInput: newSpaceDescription.trim(),
      initialMessage: newSpaceInitialMessage.trim() || undefined,
    });
  };

  const requestSendMessageConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpace) {
      toast.error('Please select or create a Google Chat support space first.');
      return;
    }
    if (!draftMessage.trim()) {
      toast.error('Please enter a message to send.');
      return;
    }
    setPendingConfirm({
      type: 'send_message',
      title: 'Confirm Sending Google Chat Message',
      description: `Send this message on your behalf to "${
        selectedSpace.displayName || selectedSpace.name
      }"?`,
      space: selectedSpace,
      messageText: draftMessage.trim(),
    });
  };

  const requestDeleteMessageConfirmation = (msg: GoogleChatMessage) => {
    setPendingConfirm({
      type: 'delete_message',
      title: 'Confirm Deleting Google Chat Message',
      description: `Are you sure you want to permanently delete this message from "${
        selectedSpace?.displayName || 'Google Chat'
      }"? This action cannot be undone.`,
      message: msg,
    });
  };

  const requestDeleteSpaceConfirmation = (space: GoogleChatSpace) => {
    setPendingConfirm({
      type: 'delete_space',
      title: 'Confirm Deleting Google Chat Space',
      description: `Are you sure you want to permanently delete the space "${
        space.displayName || space.name
      }" and all its messages in Google Chat? This action cannot be undone.`,
      space,
    });
  };

  const requestAddReactionConfirmation = (msg: GoogleChatMessage, emoji: string) => {
    setPendingConfirm({
      type: 'add_reaction',
      title: 'Confirm Adding Reaction',
      description: `Add reaction ${emoji} on your behalf to this message in Google Chat?`,
      message: msg,
      emoji,
    });
  };

  const executeConfirmedOperation = async () => {
    if (!pendingConfirm) return;
    const currentToken = token || (await getAccessToken());
    if (!currentToken) {
      setNeedsAuth(true);
      setPendingConfirm(null);
      return;
    }

    setExecutingAction(true);
    try {
      if (pendingConfirm.type === 'create_space') {
        const created = await googleChatService.createSupportSpace(
          currentToken,
          pendingConfirm.spaceNameInput,
          pendingConfirm.spaceDetailsInput
        );
        if (pendingConfirm.initialMessage) {
          await googleChatService.sendMessage(
            currentToken,
            created.name,
            pendingConfirm.initialMessage
          );
        }
        toast.success(`Support space "${created.displayName || created.name}" created!`);
        setShowCreateSpaceModal(false);
        setNewSpaceInitialMessage('');
        await fetchSpaces(currentToken);
        setSelectedSpace(created);
      } else if (pendingConfirm.type === 'send_message') {
        const sent = await googleChatService.sendMessage(
          currentToken,
          pendingConfirm.space.name,
          pendingConfirm.messageText
        );
        setMessages((prev) => [...prev, sent]);
        setDraftMessage('');
        toast.success('Support message sent to Google Chat');
      } else if (pendingConfirm.type === 'delete_message') {
        await googleChatService.deleteMessage(currentToken, pendingConfirm.message.name);
        setMessages((prev) => prev.filter((m) => m.name !== pendingConfirm.message.name));
        toast.success('Message deleted from Google Chat');
      } else if (pendingConfirm.type === 'delete_space') {
        await googleChatService.deleteSpace(currentToken, pendingConfirm.space.name);
        const remaining = spaces.filter((s) => s.name !== pendingConfirm.space.name);
        setSpaces(remaining);
        setSelectedSpace(remaining[0] || null);
        setMessages([]);
        toast.success('Space deleted from Google Chat');
      } else if (pendingConfirm.type === 'add_reaction') {
        await googleChatService.addReaction(
          currentToken,
          pendingConfirm.message.name,
          pendingConfirm.emoji
        );
        toast.success(`Added ${pendingConfirm.emoji} reaction`);
        if (selectedSpace) {
          await fetchSpaceDetails(selectedSpace, currentToken);
        }
      }
    } catch (err) {
      handleApiError(err);
    } finally {
      setExecutingAction(false);
      setPendingConfirm(null);
    }
  };

  const applySupportTemplate = (tpl: (typeof SUPPORT_TEMPLATES)[0]) => {
    if (selectedSpace) {
      setDraftMessage(tpl.message);
      toast.success(`Loaded "${tpl.label}" template into message composer`);
    } else {
      setNewSpaceName(tpl.subject);
      setNewSpaceInitialMessage(tpl.message);
      setShowCreateSpaceModal(true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Prerequisites & Setup Notice Banner (Required by Google Chat API Guidelines) */}
      <div className="rounded-3xl bg-gradient-to-br from-[#00F3FF]/10 via-white/[0.03] to-purple-500/10 border border-[#00F3FF]/30 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#00F3FF]/15 border border-[#00F3FF]/40 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5 text-[#00F3FF]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Google Chat Help &amp; Support Requirements
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#00F3FF]/20 text-[#00F3FF] border border-[#00F3FF]/30 font-bold">
                  Google Workspace API
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/65 mt-1">
                Before creating spaces or sending live messages with the Google Chat API (
                <code className="text-[#00F3FF]">chat.googleapis.com</code>), please note two
                Google Cloud prerequisites:
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPrerequisites((prev) => !prev)}
            className="text-xs font-mono text-[#00F3FF] hover:underline self-start sm:self-center shrink-0 cursor-pointer"
          >
            {showPrerequisites ? 'Hide Details' : 'Show Setup Guide'}
          </button>
        </div>

        {showPrerequisites && (
          <div className="mt-5 pt-5 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-white/75">
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <div className="font-bold text-white flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs flex items-center justify-center font-mono">
                  1
                </span>
                <span>Business or Enterprise Google Workspace Account</span>
              </div>
              <p className="text-white/60 leading-relaxed text-xs">
                Calling the Google Chat REST API with user authentication requires a{' '}
                <strong className="text-white">
                  Business or Enterprise Google Workspace account
                </strong>{' '}
                with Google Chat enabled. Standard consumer <code className="text-amber-300">@gmail.com</code>{' '}
                accounts are not supported by Google&apos;s Chat API endpoints.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-bold text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#00F3FF]/20 text-[#00F3FF] text-xs flex items-center justify-center font-mono">
                    2
                  </span>
                  <span>One-Time Google Chat App Configuration</span>
                </div>
                <p className="text-white/60 leading-relaxed text-xs">
                  Configure the Chat App details (App name, Avatar URL, and Description) on the{' '}
                  <strong className="text-white">Google Chat API &gt; Configuration</strong> page in
                  Google Cloud Console for project{' '}
                  <code className="text-[#00F3FF]">{FIREBASE_PROJECT_ID}</code>.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={CHAT_CONSOLE_CONFIG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00F3FF] hover:text-[#94FF00] transition-colors"
                >
                  <span>Open Google Chat API Configuration in Cloud Console</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Explicit Surface for HTTP 404 Chat App Not Configured or Workspace Account Error */}
      {chatApiError && (
        <div className="rounded-3xl bg-amber-500/10 border border-amber-500/40 p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="text-base sm:text-lg font-bold text-white">
                {chatApiError.isChatAppNotConfigured
                  ? 'Google Chat App Configuration Required (HTTP 404)'
                  : chatApiError.isWorkspaceAccountRequired
                  ? 'Google Workspace Account Required'
                  : 'Google Chat API Notice'}
              </h4>
              <p className="text-xs sm:text-sm text-amber-200/90 font-mono bg-black/50 p-3.5 rounded-xl border border-amber-500/20">
                {chatApiError.message}
              </p>
              {chatApiError.isChatAppNotConfigured && (
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  To finish activating Google Chat for project{' '}
                  <code className="text-amber-300">{FIREBASE_PROJECT_ID}</code>, open the Google
                  Cloud Console link below, fill in <strong>App name</strong> (e.g.,{' '}
                  <em>Aura Community ACT Support</em>), <strong>Avatar URL</strong>, and{' '}
                  <strong>Description</strong> under <em>Application info</em>, click{' '}
                  <strong>Save</strong>, and then click <strong>Retry Connection</strong>.
                </p>
              )}
              {chatApiError.isWorkspaceAccountRequired && (
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  The Google Chat API only accepts requests authenticated with a{' '}
                  <strong>Google Workspace (Business / Enterprise)</strong> account. If you are
                  signed in with a consumer <code>@gmail.com</code> address, you can switch to a
                  Google Workspace account below or use our Direct Contact Form and Discord Support.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={CHAT_CONSOLE_CONFIG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs transition-all"
                >
                  <span>Configure Chat App in Google Cloud Console</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => fetchSpaces()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/10 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Connection</span>
                </button>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-semibold text-xs border border-white/10 transition-colors cursor-pointer"
                >
                  <span>Switch Google Account</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Support Topic Templates */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-white/50 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#00F3FF]" />
            Quick Help &amp; Support Ticket Templates
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SUPPORT_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              onClick={() => applySupportTemplate(tpl)}
              className="text-left p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-[#00F3FF]/40 transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold text-white group-hover:text-[#00F3FF] transition-colors">
                  {tpl.label}
                </span>
                <HelpCircle className="w-3.5 h-3.5 text-white/30 group-hover:text-[#00F3FF] shrink-0" />
              </div>
              <p className="text-[11px] text-white/50 line-clamp-2 leading-relaxed">
                {tpl.message}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Google Chat Interface or Official Sign In Gate */}
      {needsAuth || !token ? (
        <div className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-[#00F3FF]/10 border border-[#00F3FF]/30 flex items-center justify-center mx-auto">
            <MessageSquare className="w-8 h-8 text-[#00F3FF]" />
          </div>

          <div className="max-w-lg mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Connect Google Chat for Help &amp; Support
            </h2>
            <p className="text-sm text-white/60 leading-relaxed">
              Sign in with your Google Workspace account to view your support spaces, create new
              help threads, and message our support team directly via Google Chat.
            </p>
          </div>

          {/* Official "Sign in with Google" Material Button Style per SKILL.md */}
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoggingIn}
              className="gsi-material-button inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-white hover:bg-gray-100 text-[#1f1f1f] font-medium text-sm shadow-lg transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
            >
              <div className="gsi-material-button-state" />
              <div className="gsi-material-button-content-wrapper flex items-center gap-3">
                <div className="gsi-material-button-icon w-5 h-5">
                  <svg
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    className="block w-5 h-5"
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                    <path fill="none" d="M0 0h48v48H0z" />
                  </svg>
                </div>
                <span className="gsi-material-button-contents font-semibold">
                  {isLoggingIn ? 'Connecting to Google Chat...' : 'Sign in with Google'}
                </span>
                <span className="hidden">Sign in with Google</span>
              </div>
            </button>
          </div>

          {user && (
            <p className="text-xs text-white/40">
              Signed in as <span className="text-white/70">{user.email}</span> — click above to
              grant or refresh your Google Chat session token.
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl min-h-[600px]">
          {/* Left Sidebar: Google Chat Spaces */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col bg-black/40">
            <div className="p-5 border-b border-white/10 flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#00F3FF]" />
                  <span>Support Spaces</span>
                </h3>
                <p className="text-[11px] text-white/40 mt-0.5 truncate max-w-[200px]">
                  {user?.email}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => fetchSpaces()}
                  disabled={loadingSpaces}
                  title="Refresh Spaces"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingSpaces ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateSpaceModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#00F3FF] hover:bg-[#94FF00] text-black font-bold text-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Space</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[460px] lg:max-h-none">
              {loadingSpaces ? (
                <div className="py-12 text-center text-white/40 text-xs">
                  Loading Google Chat spaces...
                </div>
              ) : spaces.length === 0 ? (
                <div className="py-12 px-4 text-center space-y-3">
                  <p className="text-xs text-white/50">
                    No Google Chat spaces found yet. Create a new support space to start chatting!
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowCreateSpaceModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Support Space</span>
                  </button>
                </div>
              ) : (
                spaces.map((space) => {
                  const isSelected = selectedSpace?.name === space.name;
                  return (
                    <div
                      key={space.name}
                      className={`group flex items-center justify-between gap-2 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#00F3FF]/15 border-[#00F3FF]/50 text-white'
                          : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] text-white/75'
                      }`}
                      onClick={() => setSelectedSpace(space)}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm truncate">
                          {space.displayName || space.name.replace('spaces/', 'Space #')}
                        </div>
                        <div className="text-[11px] text-white/40 flex items-center gap-2 mt-0.5">
                          <span>{space.spaceType || space.type || 'SPACE'}</span>
                          <span>•</span>
                          <span className="font-mono truncate">{space.name}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          requestDeleteSpaceConfirmation(space);
                        }}
                        title="Delete Space"
                        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Messages & Composer */}
          <div className="lg:col-span-8 flex flex-col justify-between min-h-[520px]">
            {selectedSpace ? (
              <>
                {/* Space Header */}
                <div className="p-5 border-b border-white/10 flex items-center justify-between gap-4 bg-black/20">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-white truncate">
                        {selectedSpace.displayName || selectedSpace.name}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        Live Space
                      </span>
                    </div>
                    {selectedSpace.spaceDetails?.description && (
                      <p className="text-xs text-white/50 truncate mt-0.5">
                        {selectedSpace.spaceDetails.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowMembersDrawer((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/80 transition-colors cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-[#00F3FF]" />
                      <span>Members ({members.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fetchSpaceDetails(selectedSpace)}
                      disabled={loadingMessages}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                      title="Refresh Messages"
                    >
                      <RefreshCw className={`w-4 h-4 ${loadingMessages ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Optional Members Drawer */}
                {showMembersDrawer && (
                  <div className="px-5 py-3 bg-black/60 border-b border-white/10 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-white/50 mr-2">Space Members:</span>
                    {members.length === 0 ? (
                      <span className="text-xs text-white/40">No member list available</span>
                    ) : (
                      members.map((m) => (
                        <span
                          key={m.name}
                          className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80"
                        >
                          {m.member?.displayName || m.name.split('/').pop()}{' '}
                          {m.role === 'ROLE_MANAGER' ? '★' : ''}
                        </span>
                      ))
                    )}
                  </div>
                )}

                {/* Messages Stream */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[420px]">
                  {loadingMessages ? (
                    <div className="py-16 text-center text-white/40 text-sm">
                      Loading messages from Google Chat...
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="py-16 text-center space-y-2">
                      <MessageSquare className="w-8 h-8 text-white/20 mx-auto" />
                      <p className="text-sm text-white/50">
                        No messages in this space yet. Send a message below to start the support
                        conversation!
                      </p>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.name}
                        className="group p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#00F3FF]/20 border border-[#00F3FF]/40 flex items-center justify-center text-xs font-bold text-[#00F3FF]">
                              {(msg.sender?.displayName || 'U').charAt(0).toUpperCase()}
                            </div>
                            <span className="text-xs font-bold text-white">
                              {msg.sender?.displayName || 'Google Chat User'}
                            </span>
                            {msg.createTime && (
                              <span className="text-[11px] text-white/40">
                                {new Date(msg.createTime).toLocaleString()}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {QUICK_REACTIONS.map((emoji) => (
                              <button
                                key={emoji}
                                type="button"
                                onClick={() => requestAddReactionConfirmation(msg, emoji)}
                                className="px-1.5 py-0.5 rounded hover:bg-white/10 text-xs transition-colors cursor-pointer"
                                title={`React with ${emoji}`}
                              >
                                {emoji}
                              </button>
                            ))}
                            <button
                              type="button"
                              onClick={() => requestDeleteMessageConfirmation(msg)}
                              className="p-1 rounded hover:bg-red-500/20 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-white/85 whitespace-pre-wrap leading-relaxed pl-9">
                          {msg.text || msg.formattedText || '(Attachment / Card Message)'}
                        </p>

                        {msg.emojiReactionSummaries && msg.emojiReactionSummaries.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pl-9 pt-1">
                            {msg.emojiReactionSummaries.map((r, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/80"
                              >
                                <span>{r.emoji?.unicode}</span>
                                <span className="text-[10px] text-white/50">
                                  {r.reactionCount || 1}
                                </span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* Message Composer */}
                <form
                  onSubmit={requestSendMessageConfirmation}
                  className="p-4 border-t border-white/10 bg-black/40 flex flex-col sm:flex-row gap-3"
                >
                  <textarea
                    rows={2}
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    placeholder={`Write a support message to ${
                      selectedSpace.displayName || 'this space'
                    }...`}
                    className="flex-1 bg-black/60 border border-white/15 rounded-2xl px-4 py-2.5 text-sm text-white placeholder-white/35 focus:outline-none focus:border-[#00F3FF] resize-none"
                  />
                  <button
                    type="submit"
                    disabled={!draftMessage.trim() || executingAction}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#00F3FF] hover:bg-[#94FF00] disabled:opacity-50 text-black font-bold text-xs uppercase tracking-wider transition-all shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Google Chat</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <MessageSquare className="w-12 h-12 text-white/20" />
                <div className="space-y-1 max-w-sm">
                  <h3 className="text-lg font-bold text-white">Select or Create a Support Space</h3>
                  <p className="text-xs text-white/50">
                    Choose an existing Google Chat space on the left or create a dedicated Aura
                    Support space to get started.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateSpaceModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00F3FF] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#94FF00] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Support Space</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: Create New Support Space */}
      {showCreateSpaceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Plus className="w-5 h-5 text-[#00F3FF]" />
                <h3 className="text-lg font-bold text-white">Create Google Chat Support Space</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateSpaceModal(false)}
                className="p-1.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={requestCreateSpaceConfirmation} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
                  Support Space Title
                </label>
                <input
                  type="text"
                  required
                  value={newSpaceName}
                  onChange={(e) => setNewSpaceName(e.target.value)}
                  placeholder="e.g., Aura Support — Account Verification"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00F3FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={newSpaceDescription}
                  onChange={(e) => setNewSpaceDescription(e.target.value)}
                  placeholder="Brief description of this support space"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00F3FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-1.5">
                  Initial Support Message (Optional)
                </label>
                <textarea
                  rows={4}
                  value={newSpaceInitialMessage}
                  onChange={(e) => setNewSpaceInitialMessage(e.target.value)}
                  placeholder="Describe how our team can help you..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00F3FF] resize-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateSpaceModal(false)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#00F3FF] hover:bg-[#94FF00] text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Continue to Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mandatory Explicit User Confirmation Modal for All Mutating/Destructive Google Chat Actions */}
      {pendingConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-[#111] border border-white/15 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/10 flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  pendingConfirm.type.startsWith('delete')
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-[#00F3FF]/20 text-[#00F3FF] border border-[#00F3FF]/30'
                }`}
              >
                {pendingConfirm.type.startsWith('delete') ? (
                  <ShieldAlert className="w-5 h-5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{pendingConfirm.title}</h3>
                <p className="text-xs text-white/60 mt-1 leading-relaxed">
                  {pendingConfirm.description}
                </p>
              </div>
            </div>

            <div className="p-6 bg-white/[0.02] text-xs text-white/75 space-y-2">
              {pendingConfirm.type === 'send_message' && (
                <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-white/40 block">
                    Message Preview:
                  </span>
                  <p className="text-white whitespace-pre-wrap break-words">
                    {pendingConfirm.messageText}
                  </p>
                </div>
              )}
              {pendingConfirm.type === 'create_space' && (
                <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1">
                  <div>
                    <span className="text-white/40">Space Name: </span>
                    <strong className="text-white">{pendingConfirm.spaceNameInput}</strong>
                  </div>
                  {pendingConfirm.initialMessage && (
                    <div className="pt-1">
                      <span className="text-white/40 block">Opening Message:</span>
                      <p className="text-white/90 whitespace-pre-wrap mt-0.5">
                        {pendingConfirm.initialMessage}
                      </p>
                    </div>
                  )}
                </div>
              )}
              {pendingConfirm.type === 'delete_message' && (
                <div className="p-3 rounded-xl bg-black/50 border border-red-500/20 text-white/80">
                  &ldquo;{pendingConfirm.message.text || pendingConfirm.message.name}&rdquo;
                </div>
              )}
            </div>

            <div className="p-6 border-t border-white/10 flex gap-3">
              <button
                type="button"
                disabled={executingAction}
                onClick={() => setPendingConfirm(null)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={executingAction}
                onClick={executeConfirmedOperation}
                className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  pendingConfirm.type.startsWith('delete')
                    ? 'bg-red-500 hover:bg-red-600 text-black'
                    : 'bg-[#00F3FF] hover:bg-[#94FF00] text-black'
                }`}
              >
                {executingAction
                  ? 'Processing...'
                  : pendingConfirm.type.startsWith('delete')
                  ? 'Confirm Delete'
                  : 'Confirm & Proceed'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

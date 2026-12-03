import { FIREBASE_PROJECT_ID } from './firebase';

export const CHAT_API_BASE = 'https://chat.googleapis.com/v1';
export const CHAT_CONSOLE_CONFIG_URL = `https://console.cloud.google.com/apis/api/chat.googleapis.com/hangouts-chat?project=${FIREBASE_PROJECT_ID}`;
export const CHAT_APP_NOT_FOUND_MESSAGE =
  'Google Chat app not found. To create a Chat app, you must turn on the Chat API and configure the app in the Google Cloud console.';

export interface GoogleChatSpace {
  name: string;
  type?: string;
  spaceType?: 'SPACE' | 'GROUP_CHAT' | 'DIRECT_MESSAGE' | string;
  displayName?: string;
  externalUserAllowed?: boolean;
  spaceThreadingState?: string;
  spaceDetails?: {
    description?: string;
    guidelines?: string;
  };
  createTime?: string;
}

export interface GoogleChatReaction {
  name?: string;
  user?: {
    name?: string;
    displayName?: string;
  };
  emoji?: {
    unicode?: string;
  };
}

export interface GoogleChatMessage {
  name: string;
  sender?: {
    name?: string;
    displayName?: string;
    email?: string;
    type?: 'HUMAN' | 'BOT' | string;
    avatarUrl?: string;
  };
  createTime?: string;
  text?: string;
  formattedText?: string;
  thread?: {
    name?: string;
  };
  emojiReactionSummaries?: {
    emoji?: { unicode?: string };
    reactionCount?: number;
  }[];
}

export interface GoogleChatMembership {
  name: string;
  state?: string;
  role?: 'ROLE_MEMBER' | 'ROLE_MANAGER' | string;
  member?: {
    name?: string;
    displayName?: string;
    type?: 'HUMAN' | 'BOT' | string;
  };
  createTime?: string;
}

export class GoogleChatApiError extends Error {
  status: number;
  isChatAppNotConfigured: boolean;
  isWorkspaceAccountRequired: boolean;
  isUnauthorized: boolean;
  rawMessage: string;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'GoogleChatApiError';
    this.status = status;
    this.rawMessage = message;
    const lower = message.toLowerCase();
    this.isChatAppNotConfigured =
      status === 404 ||
      lower.includes('google chat app not found') ||
      lower.includes('configure the app in the google cloud console');
    this.isWorkspaceAccountRequired =
      lower.includes('google workspace') ||
      lower.includes('not available for consumer') ||
      lower.includes('domain policy') ||
      (status === 403 && !lower.includes('insufficient authentication scopes'));
    this.isUnauthorized = status === 401 || lower.includes('insufficient authentication scopes');
  }
}

async function chatFetch<T>(
  accessToken: string,
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${CHAT_API_BASE}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    let errMsg = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      errMsg = errJson?.error?.message || errMsg;
    } catch {
      try {
        errMsg = (await res.text()) || errMsg;
      } catch {
        // ignore
      }
    }

    if (res.status === 404 || errMsg.toLowerCase().includes('google chat app not found')) {
      throw new GoogleChatApiError(404, CHAT_APP_NOT_FOUND_MESSAGE);
    }

    throw new GoogleChatApiError(res.status, errMsg);
  }

  if (res.status === 204) {
    return {} as T;
  }

  const text = await res.text();
  return text ? (JSON.parse(text) as T) : ({} as T);
}

export const googleChatService = {
  async listSpaces(accessToken: string): Promise<GoogleChatSpace[]> {
    const data = await chatFetch<{ spaces?: GoogleChatSpace[] }>(
      accessToken,
      '/spaces?pageSize=50'
    );
    return data.spaces || [];
  },

  async createSupportSpace(
    accessToken: string,
    displayName: string,
    description?: string
  ): Promise<GoogleChatSpace> {
    const payload: Record<string, any> = {
      spaceType: 'SPACE',
      displayName: displayName.trim().slice(0, 120),
    };
    if (description?.trim()) {
      payload.spaceDetails = {
        description: description.trim().slice(0, 500),
      };
    }
    return chatFetch<GoogleChatSpace>(accessToken, '/spaces', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async deleteSpace(accessToken: string, spaceName: string): Promise<void> {
    await chatFetch<void>(accessToken, `/${spaceName}`, {
      method: 'DELETE',
    });
  },

  async listMessages(accessToken: string, spaceName: string): Promise<GoogleChatMessage[]> {
    const data = await chatFetch<{ messages?: GoogleChatMessage[] }>(
      accessToken,
      `/${spaceName}/messages?pageSize=50`
    );
    const list = data.messages || [];
    return list.sort(
      (a, b) =>
        new Date(a.createTime || 0).getTime() - new Date(b.createTime || 0).getTime()
    );
  },

  async sendMessage(
    accessToken: string,
    spaceName: string,
    text: string
  ): Promise<GoogleChatMessage> {
    return chatFetch<GoogleChatMessage>(accessToken, `/${spaceName}/messages`, {
      method: 'POST',
      body: JSON.stringify({
        text: text.trim(),
      }),
    });
  },

  async deleteMessage(accessToken: string, messageName: string): Promise<void> {
    await chatFetch<void>(accessToken, `/${messageName}`, {
      method: 'DELETE',
    });
  },

  async addReaction(
    accessToken: string,
    messageName: string,
    unicode: string
  ): Promise<GoogleChatReaction> {
    return chatFetch<GoogleChatReaction>(accessToken, `/${messageName}/reactions`, {
      method: 'POST',
      body: JSON.stringify({
        emoji: { unicode },
      }),
    });
  },

  async listMembers(accessToken: string, spaceName: string): Promise<GoogleChatMembership[]> {
    const data = await chatFetch<{ memberships?: GoogleChatMembership[] }>(
      accessToken,
      `/${spaceName}/members?pageSize=50`
    );
    return data.memberships || [];
  },
};

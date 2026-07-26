import { ChatSpace, ChatMessage, ChatMember } from '../types';

const CHAT_BASE_URL = 'https://chat.googleapis.com/v1';

export async function listSpaces(accessToken: string): Promise<ChatSpace[]> {
  const response = await fetch(`${CHAT_BASE_URL}/spaces`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to fetch spaces (${response.status})`);
  }

  const data = await response.json();
  return data.spaces || [];
}

export async function getSpaceDetails(accessToken: string, spaceName: string): Promise<ChatSpace> {
  const response = await fetch(`${CHAT_BASE_URL}/${spaceName}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to fetch space details (${response.status})`);
  }

  return response.json();
}

export async function listMessages(accessToken: string, spaceName: string): Promise<ChatMessage[]> {
  const response = await fetch(`${CHAT_BASE_URL}/${spaceName}/messages?pageSize=50`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to fetch messages (${response.status})`);
  }

  const data = await response.json();
  return data.messages || [];
}

export async function postMessage(
  accessToken: string,
  spaceName: string,
  text: string
): Promise<ChatMessage> {
  const response = await fetch(`${CHAT_BASE_URL}/${spaceName}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: text,
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to send message (${response.status})`);
  }

  return response.json();
}

export async function createSpace(
  accessToken: string,
  displayName: string
): Promise<ChatSpace> {
  const response = await fetch(`${CHAT_BASE_URL}/spaces`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      spaceType: 'SPACE',
      displayName: displayName,
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to create Google Chat Space (${response.status})`);
  }

  return response.json();
}

export async function listMembers(accessToken: string, spaceName: string): Promise<ChatMember[]> {
  const response = await fetch(`${CHAT_BASE_URL}/${spaceName}/members`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `Failed to fetch members (${response.status})`);
  }

  const data = await response.json();
  return data.memberships || [];
}

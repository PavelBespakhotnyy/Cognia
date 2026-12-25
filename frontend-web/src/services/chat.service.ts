import { request } from '../utils/api';
import type { Contact, Message } from '../mocks/chat.mock';

export const getContacts = () => request<Contact[]>('/api/chats/contacts');

export const getMessages = (contactId: string) =>
  request<Message[]>(`/api/chats/${contactId}/messages`);

export const sendMessage = (contactId: string, text: string) =>
  request<Message>(`/api/chats/${contactId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
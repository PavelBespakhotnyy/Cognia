export interface Contact {
  id: string;
  name: string;
  role: 'STUDENT' | 'PARENT';
  lastMessage: string;
  unread: number;
}

export interface Message {
  id: number;
  from: 'me' | 'them';
  text: string;
  time: string;
}

export const mockContacts: Contact[] = [
  { id: 'lucia', name: 'Lucía Gómez', role: 'STUDENT', lastMessage: 'Can we reschedule?', unread: 2 },
  { id: 'roberto', name: 'Roberto Gómez', role: 'PARENT', lastMessage: 'Thanks for the report!', unread: 1 },
  { id: 'carlos', name: 'Carlos Ruiz', role: 'STUDENT', lastMessage: 'See you tomorrow', unread: 0 },
];

export const mockMessages: Record<string, Message[]> = {
  lucia: [
    { id: 1, from: 'them', text: 'Hello! I have a question about the homework', time: '15:20' },
    { id: 2, from: 'me', text: 'Hi Lucía! Sure, what is it?', time: '15:22' },
    { id: 3, from: 'them', text: 'Can we reschedule?', time: '15:25' },
  ],
  roberto: [
    { id: 1, from: 'me', text: 'Here is the report for this week.', time: '10:00' },
    { id: 2, from: 'them', text: 'Thanks for the report!', time: '10:15' },
  ],
  carlos: [
    { id: 1, from: 'them', text: 'See you tomorrow', time: '18:00' },
  ],
};
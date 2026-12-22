import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import './ChatPage.css';

interface Contact {
  id: string;
  name: string;
  role: 'STUDENT' | 'PARENT';
  lastMessage: string;
  unread: number;
}

interface Message {
  id: number;
  from: 'me' | 'them';
  text: string;
  time: string;
}

const mockContacts: Contact[] = [
  { id: 'lucia', name: 'Lucía Gómez', role: 'STUDENT', lastMessage: 'Can we reschedule?', unread: 2 },
  { id: 'roberto', name: 'Roberto Gómez', role: 'PARENT', lastMessage: 'Thanks for the report!', unread: 1 },
  { id: 'carlos', name: 'Carlos Ruiz', role: 'STUDENT', lastMessage: 'See you tomorrow', unread: 0 },
];

const mockMessages: Record<string, Message[]> = {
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

export function ChatPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeContactId = searchParams.get('user') || mockContacts[0].id;
  const [newMessage, setNewMessage] = useState('');

  const activeContact = mockContacts.find((c) => c.id === activeContactId);
  const messages = mockMessages[activeContactId] || [];

  const handleSelectContact = (id: string) => {
    setSearchParams({ user: id });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    console.log('Send message:', newMessage, 'to:', activeContactId);
    setNewMessage('');
  };

  return (
    <div className="chat-page">
      {/* Список контактов слева */}
      <aside className="chat-sidebar">
        <h2>Messages</h2>
        <ul className="contact-list">
          {mockContacts.map((contact) => (
            <li
              key={contact.id}
              className={`contact-item ${contact.id === activeContactId ? 'active' : ''}`}
              onClick={() => handleSelectContact(contact.id)}
            >
              <div className="contact-avatar">{contact.name[0]}</div>
              <div className="contact-info">
                <div className="contact-name">{contact.name}</div>
                <div className="contact-last">{contact.lastMessage}</div>
              </div>
              {contact.unread > 0 && (
                <span className="contact-unread">{contact.unread}</span>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* Окно переписки справа */}
      <section className="chat-window">
        {activeContact && (
          <>
            <header className="chat-window-header">
              <div className="contact-avatar">{activeContact.name[0]}</div>
              <div>
                <div className="contact-name">{activeContact.name}</div>
                <div className="contact-role">{activeContact.role}</div>
              </div>
            </header>

            <div className="chat-messages">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-message chat-message--${msg.from}`}
                >
                  <div className="chat-message-text">{msg.text}</div>
                  <div className="chat-message-time">{msg.time}</div>
                </div>
              ))}
            </div>

            <form className="chat-input-form" onSubmit={handleSend}>
              <input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="form-input"
              />
              <button type="submit" className="cta-button">Send</button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
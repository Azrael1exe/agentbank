import { getAccessToken } from './firebase';

export interface GmailMessage {
  id: string;
  snippet: string;
  subject: string;
  from: string;
  date: string;
}

export async function fetchRecentReceipts(): Promise<GmailMessage[]> {
  const token = await getAccessToken();
  if (!token) throw new Error('Not authenticated');

  // Query Gmail for recent emails containing keywords like invoice, receipt, etc.
  const query = 'fatura OR boleto OR receipt OR payment OR nubank OR itau';
  const res = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=5`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    throw new Error('Failed to fetch messages');
  }

  const data = await res.json();
  if (!data.messages) return [];

  const messages: GmailMessage[] = [];

  for (const msg of data.messages) {
    const detailRes = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const detailData = await detailRes.json();
    
    // Extract headers
    let subject = 'Unknown Subject';
    let from = 'Unknown Sender';
    let date = new Date().toISOString();

    if (detailData.payload && detailData.payload.headers) {
      for (const header of detailData.payload.headers) {
        if (header.name.toLowerCase() === 'subject') subject = header.value;
        if (header.name.toLowerCase() === 'from') from = header.value;
        if (header.name.toLowerCase() === 'date') date = header.value;
      }
    }

    messages.push({
      id: detailData.id,
      snippet: detailData.snippet || 'No snippet available...',
      subject,
      from,
      date
    });
  }

  return messages;
}

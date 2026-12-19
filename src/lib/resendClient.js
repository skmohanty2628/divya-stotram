// Server-side client for the two Resend endpoints used here.
function wire({ replyTo, ...fields }) {
  return replyTo ? { ...fields, reply_to: replyTo } : fields;
}
export class Resend {
  constructor(key) {
    async function request(path, body) {
      const response = await fetch('https://api.resend.com/emails' + path, {
        method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(15000),
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok || (path ? !Array.isArray(data?.data) : !data?.id)) {
        return { data: null, error: { message: data?.message || 'Email delivery request failed' } };
      }
      return { data, error: null };
    }
    this.emails = { send: message => request('', wire(message)) };
    this.batch = { send: messages => request('/batch', messages.map(wire)) };
  }
}

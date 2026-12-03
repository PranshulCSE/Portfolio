import { dbConnect } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import MessageActions from "@/components/admin/MessageActions";

export const revalidate = 0;

async function getMessages() {
  await dbConnect();
  const messages = await ContactMessage.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(messages));
}

function formatDate(d) {
  return new Date(d).toLocaleString();
}

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <p className="eyebrow">// admin.messages()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Messages</h1>

      <div className="mt-8 space-y-3">
        {messages.length === 0 && (
          <p className="font-mono text-sm text-muted">No messages yet.</p>
        )}
        {messages.map((m) => (
          <div
            key={m._id}
            className="panel p-5"
            style={!m.read ? { borderColor: "#59D9A6" } : undefined}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm font-semibold text-ink">
                  {m.name}{" "}
                  {!m.read && <span className="ml-2 tag !text-mint">new</span>}
                </p>
                <a href={`mailto:${m.email}`} className="text-xs text-muted hover:text-mint">
                  {m.email}
                </a>
                {m.subject && <p className="mt-1 text-xs text-muted">Subject: {m.subject}</p>}
              </div>
              <span className="whitespace-nowrap font-mono text-xs text-muted">
                {formatDate(m.createdAt)}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm text-muted">{m.message}</p>
            <div className="mt-4">
              <MessageActions id={m._id} read={m.read} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

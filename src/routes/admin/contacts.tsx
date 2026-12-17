import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, Building2, Calendar, MessageSquare, Loader2 } from "lucide-react";
import { getContacts } from "@/lib/dynamodb";
import type { ContactSubmission } from "@/lib/types";
import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";

export const Route = createFileRoute("/admin/contacts")({
  head: () => ({
    meta: [
      { title: "Contact Submissions — BXIM Admin" },
      { name: "description", content: "Review consultation enquiries submitted to BXIM Consultancy." },
      { property: "og:title", content: "Contact Submissions — BXIM Admin" },
      { property: "og:description", content: "BXIM Consultancy consultation enquiry administration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactsPage,
});

function ContactsPage() {
  const fetchContacts = useServerFn(getContacts);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetchContacts().then(setContacts).finally(() => setLoading(false));
  }, [fetchContacts]);

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold">Contact Submissions</h1>
        <p className="text-muted-foreground text-sm mt-1">{contacts.length} submission{contacts.length !== 1 ? "s" : ""}</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : contacts.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No contact submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {contacts.map((c) => (
            <div
              key={c.id}
              className="border border-border/50 rounded-xl bg-card/20 overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-4 flex items-start gap-4 hover:bg-secondary/20 transition-colors"
                onClick={() => setExpanded(expanded === c.id ? null : c.id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-semibold text-sm">{c.name}</span>
                    {c.company && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Building2 className="w-3 h-3" /> {c.company}
                      </span>
                    )}
                    {c.need && (
                      <span className="text-xs bg-navy text-white px-2 py-0.5 rounded-full">
                        {c.need === "support" ? "Customer support" : c.need === "security" ? "Security" : "Other"}
                      </span>
                    )}
                    {c.service && (
                      <span className="text-xs bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-full">
                        {c.service}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-1 flex-wrap">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {c.email}
                    </span>
                    {c.phone && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {c.phone}
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">
                  {new Date(c.created_at).toLocaleDateString("en-IN", {
                    day: "numeric", month: "short", year: "numeric",
                  })}
                </span>
              </button>

              {expanded === c.id && (
                <div className="px-6 pb-5 pt-1 border-t border-border/30 space-y-3">
                  {c.preferred_date && (
                    <p className="text-sm flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 shrink-0" />
                      Preferred date: <span className="text-foreground">{c.preferred_date}</span>
                    </p>
                  )}
                  {(c.website || c.ticket_volume || c.channels?.length || c.helpdesk || c.source) && (
                    <dl className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                      {c.website && (<><dt className="text-muted-foreground">Website</dt><dd className="text-foreground">{c.website}</dd></>)}
                      {c.ticket_volume && (<><dt className="text-muted-foreground">Monthly tickets</dt><dd className="text-foreground">{c.ticket_volume}</dd></>)}
                      {c.channels?.length ? (<><dt className="text-muted-foreground">Channels</dt><dd className="text-foreground">{c.channels.join(", ")}</dd></>) : null}
                      {c.helpdesk && (<><dt className="text-muted-foreground">Helpdesk</dt><dd className="text-foreground">{c.helpdesk}</dd></>)}
                      {c.source && (<><dt className="text-muted-foreground">Source</dt><dd className="text-foreground break-all">{c.source}</dd></>)}
                    </dl>
                  )}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Message</p>
                    <p className="text-sm text-foreground whitespace-pre-wrap">{c.message}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

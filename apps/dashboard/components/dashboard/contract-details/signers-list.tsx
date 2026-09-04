import { CheckCircle2, Clock, Mail } from "lucide-react";
import { Signer } from "../types";

interface SignersListProps {
  signers?: Signer[];
}

const defaultSigners: Signer[] = [
  {
    id: "s1",
    name: "Ashi Jaycob",
    email: "ashi@fastcontract.io",
    role: "Sender",
    signed: true,
    signedAt: "Jul 24, 2026 • 10:18 AM",
    avatarInitials: "AJ",
  },
  {
    id: "s2",
    name: "John Doe",
    email: "john@acmecorp.com",
    role: "Signer",
    signed: true,
    signedAt: "Jul 24, 2026 • 02:45 PM",
    avatarInitials: "JD",
  },
];

export function SignersList({ signers = defaultSigners }: SignersListProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-2xs space-y-4 overflow-hidden">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <h3 className="font-semibold text-base text-foreground">
          Signatories & Parties
        </h3>
        <span className="text-xs text-muted-foreground font-medium">
          {signers.length} Parties
        </span>
      </div>

      <div className="space-y-3">
        {signers.map((person) => (
          <div
            key={person.id}
            className="p-3.5 rounded-xl border border-border/60 bg-background/60 flex items-center justify-between gap-3 transition-colors hover:border-border"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-foreground text-background font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                {person.avatarInitials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground truncate">
                    {person.name}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider bg-secondary text-muted-foreground whitespace-nowrap shrink-0">
                    {person.role}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
                  <Mail className="w-3 h-3 shrink-0" /> {person.email}
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              {person.signed ? (
                <div className="flex flex-col items-end">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 whitespace-nowrap shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Signed
                  </span>
                  {person.signedAt && (
                    <span className="text-[10px] text-muted-foreground mt-1">
                      {person.signedAt}
                    </span>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-end">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold dark:text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 whitespace-nowrap shrink-0">
                    <Clock className="w-3.5 h-3.5" /> Pending
                  </span>
                  <span className="text-[10px] text-muted-foreground mt-1 whitespace-nowrap">
                    Awaiting Signature
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

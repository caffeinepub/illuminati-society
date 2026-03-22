import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Check,
  Copy,
  Crown,
  Eye,
  Filter,
  LogIn,
  LogOut,
  Shield,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Submission } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin, useSubmissionsByPlan } from "../hooks/useQueries";

const PLAN_COLORS: Record<string, string> = {
  "Adept's Path": "oklch(0.72 0.12 85)",
  "Inner Circle Path": "oklch(0.80 0.13 85)",
  "Ultimate Membership": "oklch(0.60 0.14 45)",
  "Supreme Membership": "oklch(0.55 0.18 20)",
};

const PLANS = [
  "All",
  "Adept's Path",
  "Inner Circle Path",
  "Ultimate Membership",
  "Supreme Membership",
];
const TABLE_HEADERS = [
  "#",
  "Name",
  "Email",
  "Phone",
  "Plan",
  "Date",
  "Screenshot",
];
const SKELETON_ROWS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"];
const SKELETON_COLS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7"];

function formatDate(timestamp: bigint) {
  return new Date(Number(timestamp) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function PlanBadge({ plan }: { plan: string }) {
  const color = PLAN_COLORS[plan] || "oklch(0.72 0.12 85)";
  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-cinzel uppercase tracking-wider font-bold"
      style={{
        background: `${color}22`,
        color,
        border: `1px solid ${color}55`,
      }}
    >
      {plan}
    </span>
  );
}

export default function Admin() {
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const [planFilter, setPlanFilter] = useState("All");
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: submissions, isLoading: subLoading } =
    useSubmissionsByPlan(planFilter);
  const [copied, setCopied] = useState(false);

  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";
  const principalId = identity?.getPrincipal().toString() ?? "";

  const handleCopy = () => {
    navigator.clipboard.writeText(principalId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between"
        style={{
          borderBottom: "1px solid oklch(0.72 0.12 85 / 20%)",
          background: "oklch(0.09 0 0 / 95%)",
        }}
      >
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-gold" />
          <span className="font-cinzel text-gold uppercase tracking-widest text-sm font-bold">
            Admin Panel
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={isLoggedIn ? clear : login}
            disabled={isLoggingIn}
            className="font-cinzel text-xs uppercase tracking-wider border-gold/40 text-gold hover:bg-gold/10"
            data-ocid="admin.toggle"
          >
            {isLoggedIn ? (
              <>
                <LogOut className="w-3 h-3 mr-1" /> Sign Out
              </>
            ) : (
              <>
                <LogIn className="w-3 h-3 mr-1" />{" "}
                {isLoggingIn ? "Connecting..." : "Login"}
              </>
            )}
          </Button>
          <a
            href="/"
            className="text-xs text-muted-foreground hover:text-gold transition-colors font-cinzel uppercase tracking-wider"
          >
            ← Home
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10">
        {!isLoggedIn ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.12 85 / 10%)",
                border: "1px solid oklch(0.72 0.12 85 / 30%)",
              }}
            >
              <Shield className="w-10 h-10 text-gold" />
            </div>
            <h1 className="font-cinzel text-2xl font-bold text-gradient-gold">
              Society Admin Access
            </h1>
            <p className="text-muted-foreground max-w-md">
              This area is restricted to Society administrators. Please
              authenticate to continue.
            </p>
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="font-cinzel uppercase tracking-widest text-xs px-8 py-5 text-black"
              style={{ background: "oklch(0.72 0.12 85)" }}
              data-ocid="admin.primary_button"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {isLoggingIn ? "Authenticating..." : "Access Admin Panel"}
            </Button>
          </div>
        ) : isInitializing || adminLoading ? (
          <div
            className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
            data-ocid="admin.loading_state"
          >
            <Shield className="w-10 h-10 text-gold animate-pulse" />
            <p className="text-muted-foreground font-cinzel text-sm uppercase tracking-widest">
              Verifying access...
            </p>
          </div>
        ) : !isAdmin ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6"
            data-ocid="admin.error_state"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: "oklch(0.38 0.16 20 / 15%)",
                border: "1px solid oklch(0.38 0.16 20 / 40%)",
              }}
            >
              <Shield
                className="w-10 h-10"
                style={{ color: "oklch(0.55 0.18 20)" }}
              />
            </div>
            <h1
              className="font-cinzel text-2xl font-bold"
              style={{ color: "oklch(0.65 0.18 20)" }}
            >
              Access Denied
            </h1>
            <p className="text-muted-foreground">
              You do not have administrator privileges. Share your Principal ID
              with the admin to get access.
            </p>
            <div
              className="w-full max-w-lg rounded-lg p-4 text-left"
              style={{
                background: "oklch(0.11 0 0)",
                border: "1px solid oklch(0.72 0.12 85 / 30%)",
              }}
            >
              <p className="text-xs font-cinzel uppercase tracking-widest text-gold mb-2">
                Your Principal ID
              </p>
              <p
                className="text-sm text-foreground break-all select-all font-mono"
                style={{ wordBreak: "break-all" }}
              >
                {principalId}
              </p>
              <Button
                size="sm"
                onClick={handleCopy}
                className="mt-3 font-cinzel text-xs uppercase tracking-wider text-black"
                style={{ background: "oklch(0.72 0.12 85)" }}
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 mr-1" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 mr-1" /> Copy ID
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div
                className="rounded-lg p-5"
                style={{
                  background: "oklch(0.11 0 0)",
                  border: "1px solid oklch(0.72 0.12 85 / 25%)",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-gold" />
                  <span className="text-muted-foreground text-sm font-cinzel uppercase tracking-wider">
                    Total Submissions
                  </span>
                </div>
                <p className="font-cinzel text-3xl font-bold text-gradient-gold">
                  {submissions?.length ?? 0}
                </p>
              </div>
              <div
                className="rounded-lg p-5"
                style={{
                  background: "oklch(0.11 0 0)",
                  border: "1px solid oklch(0.72 0.12 85 / 25%)",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Crown className="w-5 h-5 text-gold" />
                  <span className="text-muted-foreground text-sm font-cinzel uppercase tracking-wider">
                    Current Filter
                  </span>
                </div>
                <p className="font-cinzel text-lg font-bold text-gold">
                  {planFilter}
                </p>
              </div>
              <div
                className="rounded-lg p-5"
                style={{
                  background: "oklch(0.11 0 0)",
                  border: "1px solid oklch(0.72 0.12 85 / 25%)",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Filter className="w-5 h-5 text-gold" />
                  <span className="text-muted-foreground text-sm font-cinzel uppercase tracking-wider">
                    Filter by Plan
                  </span>
                </div>
                <Select value={planFilter} onValueChange={setPlanFilter}>
                  <SelectTrigger
                    className="bg-white/5 border-gold/30 text-sm font-cinzel"
                    data-ocid="admin.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[oklch(0.12_0_0)] border-gold/30">
                    {PLANS.map((p) => (
                      <SelectItem
                        key={p}
                        value={p}
                        className="font-cinzel text-foreground"
                      >
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div
              className="rounded-lg overflow-hidden"
              style={{ border: "1px solid oklch(0.72 0.12 85 / 25%)" }}
            >
              <Table>
                <TableHeader>
                  <TableRow
                    style={{
                      borderBottom: "1px solid oklch(0.72 0.12 85 / 20%)",
                      background: "oklch(0.12 0 0)",
                    }}
                  >
                    {TABLE_HEADERS.map((h) => (
                      <TableHead
                        key={h}
                        className="font-cinzel text-xs uppercase tracking-widest text-gold"
                      >
                        {h}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subLoading ? (
                    SKELETON_ROWS.map((rowKey) => (
                      <TableRow
                        key={rowKey}
                        style={{
                          borderBottom: "1px solid oklch(0.72 0.12 85 / 10%)",
                        }}
                      >
                        {SKELETON_COLS.map((colKey) => (
                          <TableCell key={colKey}>
                            <Skeleton className="h-4 w-24 bg-white/10" />
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : !submissions || submissions.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-center py-16"
                        data-ocid="admin.empty_state"
                      >
                        <div className="flex flex-col items-center gap-3">
                          <Users className="w-10 h-10 text-muted-foreground" />
                          <p className="text-muted-foreground font-cinzel text-sm uppercase tracking-widest">
                            No submissions yet
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    submissions.map((sub: Submission, i: number) => (
                      <TableRow
                        key={sub.id.toString()}
                        style={{
                          borderBottom: "1px solid oklch(0.72 0.12 85 / 10%)",
                        }}
                        className="hover:bg-white/5 transition-colors"
                        data-ocid={`admin.row.${i + 1}`}
                      >
                        <TableCell className="text-muted-foreground text-sm">
                          {i + 1}
                        </TableCell>
                        <TableCell className="font-medium text-foreground">
                          {sub.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {sub.email}
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {sub.phone}
                        </TableCell>
                        <TableCell>
                          <PlanBadge plan={sub.plan} />
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">
                          {formatDate(sub.timestamp)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              window.open(
                                sub.screenshot.getDirectURL(),
                                "_blank",
                              )
                            }
                            className="text-gold hover:text-gold-bright hover:bg-gold/10 font-cinzel text-xs uppercase tracking-wider"
                            data-ocid={`admin.button.${i + 1}`}
                          >
                            <Eye className="w-3 h-3 mr-1" /> View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

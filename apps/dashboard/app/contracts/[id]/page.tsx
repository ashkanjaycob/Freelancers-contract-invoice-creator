"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ChevronLeft,
  Download,
  Share2,
  Ban,
  FileX2,
  Check,
} from "lucide-react";
import { AppLayout } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  getContractById,
  StatusBadge,
  DocumentViewer,
  ProgressTimeline,
  SignersList,
  AuditLog,
  CancelModal,
  DevControls,
  ContractDetailsSkeleton,
} from "@/components/dashboard";

export default function ContractDetailsPage() {
  const params = useParams();
  const contractId = (params?.id as string) || "1";

  // Base contract from mock data
  const initialContract = React.useMemo(() => getContractById(contractId), [contractId]);

  // Active contract state (supports user updates like canceling)
  const [customContract, setCustomContract] = React.useState(initialContract);

  // Sync when initialContract changes
  const activeContract = customContract || initialContract;

  // Dev testing state
  const [isLoading, setIsLoading] = React.useState(false);
  const [isErrorState, setIsErrorState] = React.useState(false);

  // UI Interactive States
  const [isCancelModalOpen, setIsCancelModalOpen] = React.useState(false);
  const [isShared, setIsShared] = React.useState(false);
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleCancelContract = () => {
    if (activeContract) {
      setCustomContract({
        ...activeContract,
        status: "Canceled",
        timeline: [
          ...(activeContract.timeline || []),
          {
            id: "cancel",
            title: "Canceled",
            description: "Contract canceled by user",
            timestamp: "Just now",
            status: "completed",
          },
        ],
        auditLogs: [
          {
            id: `a-${Date.now()}`,
            action: "Contract Canceled",
            user: "Ashi Jaycob",
            timestamp: "Just now",
            details: "Canceled via web dashboard",
          },
          ...(activeContract.auditLogs || []),
        ],
      });
    }
  };

  const handleShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setIsShared(true);
      setTimeout(() => setIsShared(false), 2000);
    }
  };

  const handleDownloadPdf = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
    }, 1200);
  };

  // Render Invalid / Not Found Error State
  if (isErrorState || !activeContract) {
    return (
      <AppLayout>
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
          <Link
            href="/contracts"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-medium"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Contracts
          </Link>

          <div className="rounded-2xl border border-dashed border-destructive/40 bg-destructive/5 p-8 sm:p-14 text-center flex flex-col items-center justify-center space-y-4 min-h-95">
            <div className="w-14 h-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center border border-destructive/20 shadow-2xs">
              <FileX2 className="w-7 h-7" />
            </div>
            <div className="space-y-1.5 max-w-md">
              <h2 className="text-xl font-bold text-foreground">
                Contract Not Found or Invalid
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                The e-contract ID <code className="px-1.5 py-0.5 rounded bg-muted font-mono">{contractId}</code> could not be found, has been permanently removed, or you do not have permission to access it.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Link href="/contracts">
                <Button className="rounded-xl px-5 h-9 text-xs sm:text-sm font-semibold">
                  Return to All Contracts
                </Button>
              </Link>
              {isErrorState && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsErrorState(false)}
                  className="rounded-xl text-xs h-9"
                >
                  Clear Dev Error State
                </Button>
              )}
            </div>
          </div>
        </div>

        <DevControls
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          isEmpty={isErrorState}
          setIsEmpty={setIsErrorState}
        />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/contracts"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back to All Contracts
          </Link>

          <span className="text-xs text-muted-foreground font-mono">
            ID: #{activeContract.id}
          </span>
        </div>

        {/* Top Header Card */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground truncate">
                  {activeContract.name}
                </h1>
                <StatusBadge status={activeContract.status} />
              </div>
              <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-3">
                <span>Parties: <strong className="text-foreground font-semibold">{activeContract.parties}</strong></span>
                <span>•</span>
                <span>Amount: <strong className="text-foreground font-semibold">{activeContract.amount}</strong></span>
                {activeContract.updatedAt && (
                  <>
                    <span>•</span>
                    <span>Last updated: {activeContract.updatedAt}</span>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons Toolbar */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Download PDF */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadPdf}
                disabled={isDownloading}
                className="rounded-xl h-9 text-xs gap-1.5 font-medium"
              >
                <Download className={`w-3.5 h-3.5 ${isDownloading ? "animate-bounce" : ""}`} />
                {isDownloading ? "Downloading..." : "Download PDF"}
              </Button>

              {/* Share Link */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleShareLink}
                className="rounded-xl h-9 text-xs gap-1.5 font-medium"
              >
                {isShared ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-muted-foreground" /> Share Link
                  </>
                )}
              </Button>

              {/* Cancel Contract (Destructive Action) */}
              {activeContract.status !== "Canceled" && activeContract.status !== "Signed" && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setIsCancelModalOpen(true)}
                  className="rounded-xl h-9 text-xs gap-1.5 font-semibold"
                >
                  <Ban className="w-3.5 h-3.5" /> Cancel Contract
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Loading Skeleton or Main Content Grid */}
        {isLoading ? (
          <ContractDetailsSkeleton />
        ) : (
          <>
            {/* Progress Timeline Flow */}
            <ProgressTimeline steps={activeContract.timeline} />

            {/* Main Content Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Document Viewer (2 columns on lg) */}
              <div className="lg:col-span-2 space-y-6">
                <DocumentViewer content={activeContract.content} title={activeContract.name} />
              </div>

              {/* Sidebar Info Panels (1 column on lg) */}
              <div className="space-y-6">
                {/* Signers & Parties */}
                <SignersList signers={activeContract.signers} />

                {/* Audit Log / History */}
                <AuditLog logs={activeContract.auditLogs} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Cancel Confirmation Modal */}
      <CancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelContract}
        contractTitle={activeContract.name}
      />

      {/* Floating Dev Control Panel for Testing */}
      <DevControls
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        isEmpty={isErrorState}
        setIsEmpty={setIsErrorState}
      />
    </AppLayout>
  );
}

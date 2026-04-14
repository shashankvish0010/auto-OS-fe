"use client";

import { useWorkflowPipelineStore } from "@/stores";
import { useStoreCredential, useVerifyCredential, useGetAction, usePollVerifyJob, useResolveWorkflowAction } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ShieldCheck,
  Loader2,
  KeyRound,
  ChevronRight,
  ChevronLeft,
  Info,
  Save,
  CheckCircle2,
  XCircle,
  MessageSquareCode,
  RefreshCw
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type DialogPhase = "credentials" | "verifying" | "otp" | "otp_polling" | "verified" | "failed";

export function CredentialsStep() {
  const {
    pendingCredentials,
    provisionedCredentials,
    markCredentialProvisioned,
    goToStep
  } = useWorkflowPipelineStore();

  const [activePlatform, setActivePlatform] = useState<string | null>(null);
  const [dialogPhase, setDialogPhase] = useState<DialogPhase>("credentials");

  // Credential input state
  const [authMode, setAuthMode] = useState<"standard" | "advanced">("standard");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginUrl, setLoginUrl] = useState("");
  const [rawJson, setRawJson] = useState("");

  // OTP state
  const [otpCode, setOtpCode] = useState("");
  const [pendingActionId, setPendingActionId] = useState<string | null>(null);
  const [otpDescription, setOtpDescription] = useState("");
  const [verifyErrorReason, setVerifyErrorReason] = useState("");

  // Async verify job state
  const [verifyJobId, setVerifyJobId] = useState<string | null>(null);
  const [verifyStatusMessage, setVerifyStatusMessage] = useState("");

  const storeCredentialMutation = useStoreCredential();
  const verifyCredentialMutation = useVerifyCredential();
  const resolveActionMutation = useResolveWorkflowAction();

  // Poll verify job while in verifying phase
  const { data: verifyJobData } = usePollVerifyJob(
    verifyJobId,
    dialogPhase === "verifying"
  );

  // Poll action status while OTP is pending
  const { data: actionData } = useGetAction(
    pendingActionId,
    dialogPhase === "otp" || dialogPhase === "otp_polling"
  );

  const resetAll = useCallback(() => {
    setUsername("");
    setPassword("");
    setLoginUrl("");
    setRawJson("");
    setAuthMode("standard");
    setOtpCode("");
    setPendingActionId(null);
    setOtpDescription("");
    setVerifyErrorReason("");
    setVerifyJobId(null);
    setVerifyStatusMessage("");
    setDialogPhase("credentials");
  }, []);

  const handleVerificationSuccess = useCallback(() => {
    if (!activePlatform) return;
    markCredentialProvisioned(activePlatform);
    setDialogPhase("verified");
    toast.success(`${activePlatform} session authorized`);
    // Auto-close after brief success display
    setTimeout(() => {
      setActivePlatform(null);
      resetAll();
    }, 1800);
  }, [activePlatform, markCredentialProvisioned, resetAll]);

  // React to verify job poll updates
  useEffect(() => {
    if (!verifyJobData) return;
    if (verifyJobData.message) setVerifyStatusMessage(verifyJobData.message);
    const status = verifyJobData.status;
    if (!status || status === "PENDING") return;
    if (status === "VERIFIED") {
      handleVerificationSuccess();
    } else if (status === "OTP_REQUIRED") {
      setPendingActionId(verifyJobData.actionId ?? null);
      setOtpDescription(verifyJobData.description ?? `${activePlatform} requires a verification code.`);
      setVerifyJobId(null);
      setDialogPhase("otp");
    } else {
      // FAILED or NO_CREDENTIAL
      setVerifyErrorReason(verifyJobData.reason || verifyJobData.message || "Login verification failed.");
      setVerifyJobId(null);
      setDialogPhase("failed");
    }
  }, [verifyJobData, activePlatform, handleVerificationSuccess]);

  // React to action status updates from polling
  useEffect(() => {
    if (!actionData?.action) return;
    const status = actionData.action.status;
    if (status === "RESOLVED") {
      handleVerificationSuccess();
    } else if (status === "FAILED") {
      setVerifyErrorReason("OTP was incorrect or expired.");
      setDialogPhase("failed");
    }
  }, [actionData?.action, handleVerificationSuccess]);

  // Previous resetAll definition removed since it's now with useCallback above

  const handleConnect = async () => {
    if (!activePlatform) return;

    let finalCredential = "";
    if (authMode === "standard") {
      if (!username.trim() || !password.trim()) {
        toast.error("Username and Password are required");
        return;
      }
      const cred: Record<string, string> = { username, password };
      if (loginUrl.trim()) cred.loginUrl = loginUrl.trim();
      finalCredential = JSON.stringify(cred);
    } else {
      if (!rawJson.trim()) {
        toast.error("Session data is required");
        return;
      }
      finalCredential = rawJson.trim();
    }

    setDialogPhase("verifying");
    try {
      // Step 1: Store credential
      const storeResponse = await storeCredentialMutation.mutateAsync({
        tenantId: "e29b41d4-a716-4466-5544-000000000001",
        serviceName: activePlatform.toUpperCase(),
        credential: finalCredential,
      });

      if (!storeResponse.success) {
        setVerifyErrorReason(storeResponse.message || "Failed to store credential.");
        setDialogPhase("failed");
        return;
      }

      // Step 2: Kick off async verify job (returns immediately with jobId)
      const triggerResponse = await verifyCredentialMutation.mutateAsync({
        tenantId: "e29b41d4-a716-4466-5544-000000000001",
        serviceName: activePlatform.toUpperCase(),
      });

      if (!triggerResponse.success) {
        setVerifyErrorReason(triggerResponse.message || "Failed to start verification.");
        setDialogPhase("failed");
        return;
      }

      // Store jobId so the poll query activates
      setVerifyStatusMessage(triggerResponse.message);
      setVerifyJobId(triggerResponse.jobId);
      // dialogPhase stays "verifying" — poll useEffect drives all transitions
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || "An unexpected error occurred.";
      setVerifyErrorReason(message);
      setDialogPhase("failed");
    }
  };

  const handleSubmitOtp = async () => {
    if (!pendingActionId || !otpCode.trim()) {
      toast.error("Please enter the OTP code");
      return;
    }
    setDialogPhase("otp_polling");
    try {
      const response = await resolveActionMutation.mutateAsync({
        actionId: pendingActionId,
        payload: { otp: otpCode.trim() },
      });
      if (response.success && response.data?.status === "VERIFIED") {
        handleVerificationSuccess();
      }
      // If not resolved yet, polling via useGetAction will take over
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || "Failed to submit OTP.";
      setVerifyErrorReason(message);
      setDialogPhase("failed");
    }
  };

  const isAllConnected = pendingCredentials.every(pc => provisionedCredentials.includes(pc.platform));

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 bg-background gap-12 overflow-y-auto relative">
      {/* Absolute Back Button */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-8 left-8 text-muted-foreground opacity-50 hover:opacity-100 transition-opacity gap-2 font-bold uppercase text-[10px] tracking-widest"
        onClick={() => goToStep("COMMIT")}
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        Back to Commit
      </Button>

      <div className="text-center space-y-4 max-w-lg">
        <div className="mx-auto w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 mb-4">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Service Authorization</h2>
        <p className="text-sm font-medium opacity-60">Authorize browser-based agents to navigate login walls.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl w-full">
        {pendingCredentials.map((pc, idx) => {
          const isConnected = provisionedCredentials.includes(pc.platform);
          return (
            <Card
              key={idx}
              className={cn(
                "border-border/40 shadow-sm transition-all duration-300 rounded-xl",
                isConnected && "bg-primary/5 border-primary/20 scale-[1.02]"
              )}
            >
              <CardHeader className="p-6 pb-4">
                <div className="flex items-center justify-between">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500",
                    isConnected ? "bg-primary text-primary-foreground" : "bg-muted/30 text-muted-foreground"
                  )}>
                    <KeyRound className="w-5 h-5" />
                  </div>
                  {isConnected && (
                    <Badge className="bg-primary hover:bg-primary text-white font-bold uppercase text-[9px] px-2 py-0.5 rounded-full shadow-sm">
                      Authorized
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg tracking-tight uppercase tracking-widest">{pc.platform}</h3>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60 italic">Used by: {pc.agentName}</p>
                </div>
                <Button
                  variant={isConnected ? "ghost" : "link"}
                  className={cn(
                    "w-full h-10 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg active:scale-95",
                    isConnected ? "text-primary hover:bg-transparent" : "bg-primary text-primary-foreground hover:scale-[1.03] no-underline"
                  )}
                  onClick={() => { setActivePlatform(pc.platform); setDialogPhase("credentials"); }}
                  disabled={isConnected}
                >
                  {isConnected ? "Session Active" : "Authorize session"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="w-full max-w-sm pt-6">
        <Button
          className="w-full h-12 text-sm font-semibold gap-2 shadow-sm rounded-xl bg-primary hover:bg-primary/95 transition-all active:scale-[0.98]"
          disabled={!isAllConnected}
          onClick={() => goToStep("VERIFY")}
        >
          Check Connectivity
          <ChevronRight className="w-4 h-4 opacity-50" />
        </Button>
      </div>

      {/* Credential / Verify Dialog */}
      <Dialog open={!!activePlatform} onOpenChange={() => { if (dialogPhase !== "verifying" && dialogPhase !== "otp_polling") { setActivePlatform(null); resetAll(); } }}>
        <DialogContent className="sm:max-w-md border shadow-2xl p-0 bg-background overflow-hidden rounded-2xl">

          {/* ── Phase: CREDENTIALS INPUT ── */}
          {dialogPhase === "credentials" && (
            <Tabs value={authMode} onValueChange={(v: any) => setAuthMode(v)} className="w-full">
              <div className="p-8 space-y-8">
                <DialogHeader className="space-y-4">
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <DialogTitle className="text-xl font-semibold tracking-tight uppercase">Authorize {activePlatform}</DialogTitle>
                    <TabsList className="bg-muted/30 border border-border/40 p-1 h-8">
                      <TabsTrigger value="standard" className="text-[9px] uppercase font-bold tracking-widest">Standard login</TabsTrigger>
                      <TabsTrigger value="advanced" className="text-[9px] uppercase font-bold tracking-widest">Advanced / JSON</TabsTrigger>
                    </TabsList>
                  </div>
                </DialogHeader>

                <TabsContent value="standard" className="space-y-6 mt-0">
                  <div className="space-y-4">
                    <div className="space-y-3 px-1">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">Username / Email</Label>
                      <Input
                        placeholder="Enter username..."
                        className="h-12 text-sm font-bold bg-muted/10 border-border/40 focus:border-primary/40 transition-all rounded-xl px-4"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3 px-1">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">Password</Label>
                      <Input
                        type="password"
                        placeholder="Enter password..."
                        className="h-12 text-sm font-bold bg-muted/10 border-border/40 focus:border-primary/40 transition-all rounded-xl px-4"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3 px-1">
                      <div className="flex items-center gap-2 ml-1">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Login URL</Label>
                        <Badge variant="outline" className="text-[8px] font-bold uppercase tracking-widest opacity-50">Optional</Badge>
                      </div>
                      <Input
                        placeholder="https://app.example.com/login"
                        className="h-12 text-sm font-bold bg-muted/10 border-border/40 focus:border-primary/40 transition-all rounded-xl px-4"
                        value={loginUrl}
                        onChange={(e) => setLoginUrl(e.target.value)}
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-6 mt-0">
                  <div className="space-y-3 px-1">
                    <div className="flex items-center justify-between ml-1">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70">Session / Cookie JSON</Label>
                      <Badge variant="outline" className="text-[8px] font-bold uppercase tracking-widest opacity-60">Gold Standard</Badge>
                    </div>
                    <Textarea
                      placeholder='{"cookies": [...], "userAgent": "..."}'
                      className="min-h-[160px] text-[11px] font-mono bg-muted/10 border-border/40 focus:border-primary/40 transition-all rounded-xl px-4 py-3 leading-relaxed"
                      value={rawJson}
                      onChange={(e) => setRawJson(e.target.value)}
                    />
                    <p className="text-[10px] text-muted-foreground font-medium italic opacity-60 px-1 leading-snug">
                      Paste raw JSON or session cookies from browser extensions for maximum fidelity.
                    </p>
                  </div>
                </TabsContent>

                <div className="p-4 bg-muted/10 rounded-xl border border-dashed border-border/40 flex items-start gap-4">
                  <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-[10px] text-foreground font-black uppercase tracking-wider">Mission Intel:</p>
                    <p className="text-[9px] text-muted-foreground font-bold uppercase leading-relaxed tracking-tight opacity-70">
                      Aizen OS agents interact as real users. Use a user login, not an API key.
                      Cookies bypass 2FA and Captchas entirely.
                    </p>
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    className="w-full h-12 text-sm font-semibold gap-2 shadow-sm bg-primary hover:bg-primary/95 transition-all rounded-xl active:scale-95"
                    onClick={handleConnect}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Finalize Authorization
                  </Button>
                </DialogFooter>
              </div>
            </Tabs>
          )}

          {/* ── Phase: VERIFYING (live login in progress) ── */}
          {dialogPhase === "verifying" && (
            <div className="p-8 flex flex-col items-center justify-center gap-6 min-h-[320px]">
              <div className="w-14 h-14 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest">Running live login test</p>
                <p className="text-[10px] text-muted-foreground font-medium opacity-60">
                  Verifying credentials against {activePlatform}…
                </p>
              </div>
              {verifyStatusMessage && (
                <div className="w-full px-2">
                  <div className="flex justify-center items-center gap-3 p-3 bg-muted/10 rounded-xl border border-dashed border-border/40">
                    <RefreshCw className="w-3.5 h-3.5 text-primary animate-spin shrink-0 mt-0.5" />
                    <p className="text-[10px] text-muted-foreground font-medium leading-snug opacity-80">
                      {verifyStatusMessage}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Phase: OTP REQUIRED ── */}
          {(dialogPhase === "otp" || dialogPhase === "otp_polling") && (
            <div className="p-8 space-y-8">
              <DialogHeader className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                  <MessageSquareCode className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="space-y-1">
                  <DialogTitle className="text-xl font-semibold tracking-tight uppercase">2FA Required</DialogTitle>
                  <p className="text-[11px] text-muted-foreground font-medium leading-snug opacity-70">{otpDescription}</p>
                </div>
              </DialogHeader>

              <div className="space-y-3 px-1">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/70 ml-1">Verification Code</Label>
                <Input
                  placeholder="Enter OTP code..."
                  className="h-12 text-sm font-bold bg-muted/10 border-border/40 focus:border-primary/40 transition-all rounded-xl px-4 tracking-[0.3em] text-center"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  disabled={dialogPhase === "otp_polling"}
                  maxLength={8}
                />
              </div>

              {dialogPhase === "otp_polling" && (
                <div className="flex items-center gap-3 p-3 bg-muted/10 rounded-xl border border-dashed border-border/40">
                  <RefreshCw className="w-3.5 h-3.5 text-primary animate-spin shrink-0" />
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest opacity-70">
                    Verifying code…
                  </p>
                </div>
              )}

              <DialogFooter>
                <Button
                  className="w-full h-12 text-sm font-semibold gap-2 shadow-sm bg-primary hover:bg-primary/95 transition-all rounded-xl active:scale-95"
                  onClick={handleSubmitOtp}
                  disabled={dialogPhase === "otp_polling" || !otpCode.trim()}
                >
                  {dialogPhase === "otp_polling"
                    ? <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    : <ShieldCheck className="w-4 h-4 mr-2" />}
                  Submit Code
                </Button>
              </DialogFooter>
            </div>
          )}

          {/* ── Phase: VERIFIED ── */}
          {dialogPhase === "verified" && (
            <div className="p-8 flex flex-col items-center justify-center gap-6 min-h-[280px]">
              <div className="w-14 h-14 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-primary">Login Verified</p>
                <p className="text-[10px] text-muted-foreground font-medium opacity-60">
                  {activePlatform} session persisted for future workflow runs.
                </p>
              </div>
            </div>
          )}

          {/* ── Phase: FAILED ── */}
          {dialogPhase === "failed" && (
            <div className="p-8 space-y-8">
              <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-destructive/5 border border-destructive/10 flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-destructive" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-destructive">Authorization Failed</p>
                  {verifyErrorReason && (
                    <p className="text-[10px] text-muted-foreground font-medium opacity-70 max-w-xs leading-snug">
                      {verifyErrorReason}
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full h-12 text-[10px] font-black uppercase tracking-widest rounded-xl"
                onClick={() => setDialogPhase("credentials")}
              >
                Try Again
              </Button>
            </div>
          )}

        </DialogContent>
      </Dialog>
    </div>
  );
}


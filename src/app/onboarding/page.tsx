"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type Step = "welcome" | "whatsapp" | "leads" | "template" | "campaign" | "done";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("welcome");
  const [loading, setLoading] = useState(false);

  const handleNext = async (nextStep: Step, isFinal = false) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    
    if (isFinal) {
      router.push("/dashboard");
    } else {
      setStep(nextStep);
    }
  };

  const renderWelcome = () => (
    <div className="flex flex-col gap-6 text-center items-center">
      <h1 
        style={{
          fontSize: "var(--sys-typography-headline-style-headline-large-font-size)",
          color: "var(--sys-color-role-neutral-color-role-on-surface)",
          fontWeight: "bold"
        }}
      >
        Welcome to Send Signal
      </h1>
      <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
        Let&apos;s get your account set up so you can start sending personalized WhatsApp campaigns.
      </p>
      <Button size="lg" onClick={() => handleNext("whatsapp")} isLoading={loading}>
        Get Started
      </Button>
    </div>
  );

  const renderWhatsApp = () => (
    <div className="flex flex-col gap-6">
      <h2 style={{ fontSize: "var(--sys-typography-title-style-title-large-font-size)" }}>Connect WhatsApp Business</h2>
      <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
        To send messages, you need to connect your official WhatsApp Business API account.
      </p>
      
      <div className="flex flex-col gap-4">
        <Input label="Business Account ID" placeholder="e.g. 1029384756" />
        <Input label="Phone Number ID" placeholder="e.g. 192837465" />
        <Input label="Access Token" type="password" placeholder="EAA..." />
      </div>

      <div className="flex justify-between mt-4">
        <Button variant="ghost" onClick={() => setStep("welcome")} disabled={loading}>Back</Button>
        <Button onClick={() => handleNext("leads")} isLoading={loading}>Connect & Continue</Button>
      </div>
    </div>
  );

  const renderLeads = () => (
    <div className="flex flex-col gap-6">
      <h2 style={{ fontSize: "var(--sys-typography-title-style-title-large-font-size)" }}>Import Your First Leads</h2>
      <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
        Upload a CSV to import contacts. Ensure you have columns for Phone and Name.
      </p>
      
      <div 
        className="border-2 border-dashed rounded-lg p-12 text-center"
        style={{ borderColor: "var(--sys-color-role-input-border-border-default)" }}
      >
        <p style={{ color: "var(--sys-color-role-primary-color-role-primary-color)", fontWeight: "bold" }}>
          Click to upload CSV
        </p>
        <p className="text-sm mt-2" style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
          Max 5MB. Must contain E.164 formatted phone numbers.
        </p>
      </div>

      <div className="flex justify-between mt-4">
        <Button variant="ghost" onClick={() => setStep("whatsapp")} disabled={loading}>Back</Button>
        <Button onClick={() => handleNext("template")} isLoading={loading}>Skip or Continue</Button>
      </div>
    </div>
  );

  const renderTemplate = () => (
    <div className="flex flex-col gap-6">
      <h2 style={{ fontSize: "var(--sys-typography-title-style-title-large-font-size)" }}>Create a Message Template</h2>
      <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
        This is the message your leads will receive. You can use {"{FirstName}"} to personalize it.
      </p>
      
      <Input label="Template Name" placeholder="e.g. Welcome Message" />
      <div className="flex flex-col gap-1 w-full">
        <label style={{ fontSize: "var(--sys-typography-label-style-label-medium-font-size)", color: "var(--sys-color-role-neutral-color-role-on-surface)" }} className="font-medium">
          Message Body
        </label>
        <textarea 
          className="flex min-h-[100px] w-full rounded-md px-3 py-2 focus:outline-none"
          style={{
            backgroundColor: "var(--sys-color-role-neutral-color-role-surface)",
            color: "var(--sys-color-role-neutral-color-role-on-surface)",
            borderColor: "var(--sys-color-role-input-border-border-default)",
            borderWidth: "1px",
            borderStyle: "solid",
          }}
          defaultValue="Hi {FirstName}, thanks for reaching out. How can we help you today?"
        />
      </div>

      <div className="flex justify-between mt-4">
        <Button variant="ghost" onClick={() => setStep("leads")} disabled={loading}>Back</Button>
        <Button onClick={() => handleNext("campaign")} isLoading={loading}>Save Template</Button>
      </div>
    </div>
  );

  const renderCampaign = () => (
    <div className="flex flex-col gap-6">
      <h2 style={{ fontSize: "var(--sys-typography-title-style-title-large-font-size)" }}>Launch a Campaign</h2>
      <p style={{ color: "var(--sys-color-role-neutral-color-role-on-surface-variant)" }}>
        Ready to send? Give your campaign a name and we&apos;ll dispatch it to your imported leads.
      </p>
      
      <Input label="Campaign Name" placeholder="e.g. October Outreach" />

      <div className="flex justify-between mt-4">
        <Button variant="ghost" onClick={() => setStep("template")} disabled={loading}>Back</Button>
        <Button variant="primary" onClick={() => handleNext("done", true)} isLoading={loading}>
          Launch & Go to Dashboard
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {step === "welcome" && renderWelcome()}
      {step === "whatsapp" && renderWhatsApp()}
      {step === "leads" && renderLeads()}
      {step === "template" && renderTemplate()}
      {step === "campaign" && renderCampaign()}
    </>
  );
}

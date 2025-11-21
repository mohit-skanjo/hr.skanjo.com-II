"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { 
  Mail, 
  FolderOpen, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Loader2,
  Shield,
  Zap
} from "lucide-react";
import Image from "next/image";

const steps = [
  { id: 1, title: "Welcome", icon: Shield },
  { id: 2, title: "Connect Gmail", icon: Mail },
  { id: 3, title: "Connect Drive", icon: FolderOpen },
  { id: 4, title: "Setup Complete", icon: CheckCircle2 },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [gmailConnected, setGmailConnected] = useState(false);
  const [driveConnected, setDriveConnected] = useState(false);

  const progress = (currentStep / steps.length) * 100;

  const handleGmailConnect = async () => {
    setIsLoading(true);
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    setGmailConnected(true);
    setIsLoading(false);
  };

  const handleDriveConnect = async () => {
    setIsLoading(true);
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    setDriveConnected(true);
    setIsLoading(false);
  };

  const handleComplete = () => {
    window.location.href = "/dashboard";
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-2 ${
                  step.id <= currentStep ? "text-yellow-400" : "text-blue-400"
                }`}
              >
                <step.icon className="w-5 h-5" />
                <span className="text-sm font-medium hidden sm:inline">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 bg-white/95 backdrop-blur-sm">
              {currentStep === 1 && (
                <div className="text-center">
                  <Image
                    src="/logo.png"
                    alt="Skanjo"
                    width={120}
                    height={120}
                    className="w-24 h-24 mx-auto mb-6"
                  />
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    Welcome to Skanjo
                  </h2>
                  <p className="text-slate-600 mb-6">
                    Let's get you set up in just 3 simple steps. We'll connect your Gmail and Google Drive to start building your intelligent talent pool.
                  </p>
                  <div className="space-y-4 mb-8">
                    <Label htmlFor="email" className="text-left block">
                      Your Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="recruiter@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="text-lg"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center mb-8">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <Zap className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm font-medium text-slate-700">5 min setup</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <Shield className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <p className="text-sm font-medium text-slate-700">Secure & Private</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <CheckCircle2 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm font-medium text-slate-700">No credit card</p>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      Connect Your Gmail
                    </h2>
                    <p className="text-slate-600">
                      We'll scan your inbox for CV attachments and automatically index them.
                    </p>
                  </div>

                  {!gmailConnected ? (
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-slate-900 mb-2">What we'll access:</h3>
                        <ul className="space-y-2 text-sm text-slate-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Read email attachments (PDFs, DOCX)</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Monitor new emails with CV attachments</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Extract candidate information</span>
                          </li>
                        </ul>
                      </div>

                      <Button
                        onClick={handleGmailConnect}
                        disabled={isLoading}
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                        size="lg"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Connecting...
                          </>
                        ) : (
                          <>
                            <Mail className="mr-2 h-5 w-5" />
                            Connect Gmail Account
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        Gmail Connected!
                      </h3>
                      <p className="text-slate-600">
                        We're now monitoring your inbox for CVs.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FolderOpen className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      Connect Google Drive
                    </h2>
                    <p className="text-slate-600">
                      Select folders where you store CVs and we'll index them automatically.
                    </p>
                  </div>

                  {!driveConnected ? (
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-slate-900 mb-2">What we'll access:</h3>
                        <ul className="space-y-2 text-sm text-slate-700">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Read files from selected folders</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Monitor for new CV uploads</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>Auto-index PDF and DOCX files</span>
                          </li>
                        </ul>
                      </div>

                      <Button
                        onClick={handleDriveConnect}
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        size="lg"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Connecting...
                          </>
                        ) : (
                          <>
                            <FolderOpen className="mr-2 h-5 w-5" />
                            Connect Google Drive
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        Drive Connected!
                      </h3>
                      <p className="text-slate-600">
                        We're now indexing your CV folders.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {currentStep === 4 && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">
                    You're All Set! 🎉
                  </h2>
                  <p className="text-slate-600 mb-8">
                    We're now processing your CVs. This may take a few minutes depending on the number of files.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-3xl font-bold text-blue-600 mb-1">247</p>
                      <p className="text-sm text-slate-600">CVs Found</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-lg">
                      <p className="text-3xl font-bold text-emerald-600 mb-1">89%</p>
                      <p className="text-sm text-slate-600">Indexed</p>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    onClick={handleComplete}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold"
                  >
                    Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              )}

              {/* Navigation Buttons */}
              {currentStep < 4 && (
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    onClick={nextStep}
                    disabled={
                      (currentStep === 1 && !email) ||
                      (currentStep === 2 && !gmailConnected) ||
                      (currentStep === 3 && !driveConnected)
                    }
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
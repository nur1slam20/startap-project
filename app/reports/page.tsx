"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ReportUploader } from "@/components/reports/report-uploader";
import { ReportAnalysisDisplay } from "@/components/reports/report-analysis";
import { ReportAnalysis } from "@/lib/aiService";
import { FileText } from "lucide-react";

export default function ReportsPage() {
  const [analysis, setAnalysis] = useState<ReportAnalysis | null>(null);

  const handleAnalysisComplete = (analysisData: ReportAnalysis) => {
    setAnalysis(analysisData);
  };

  const handleReset = () => {
    setAnalysis(null);
  };

  return (
    <div className="container px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <FileText className="h-10 w-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold">Report Analysis</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your sprint reports for AI-powered analysis and insights
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {!analysis ? (
          <ReportUploader onAnalysisComplete={handleAnalysisComplete} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <ReportAnalysisDisplay analysis={analysis} />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <button
                onClick={handleReset}
                className="w-full py-2 px-4 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Upload Another Report
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}




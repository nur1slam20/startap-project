"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileText, X, Loader2 } from "lucide-react";
import { ReportAnalysis } from "@/lib/aiService";
import { api } from "@/lib/api";

interface ReportUploaderProps {
  onAnalysisComplete?: (analysis: ReportAnalysis) => void;
}

export function ReportUploader({ onAnalysisComplete }: ReportUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    const validTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    const validExtensions = [".pdf", ".doc", ".docx", ".txt"];

    const fileExtension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (
      !validTypes.includes(selectedFile.type) &&
      !validExtensions.includes(fileExtension)
    ) {
      setError("Please upload a PDF, DOCX, or TXT file");
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setFile(selectedFile);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setIsAnalyzing(true);
    setError(null);

    try {
      // Upload file to backend
      const uploadResult = await api.uploadReport(file, file.name);
      const reportId = uploadResult.report.id;

      // Read file content for analysis
      const fileContent = await readFileContent(file);

      // Generate AI analysis
      const analysisResult = await api.generateInsights({
        text: fileContent,
        reportId,
        type: "report",
      });

      // Format analysis result
      const analysis: ReportAnalysis = analysisResult.analysis || {
        summary: analysisResult.insight?.message || "Analysis completed",
        keyPoints: [],
        recommendations: [],
        insights: [analysisResult.insight?.message || "Report analyzed"],
        score: 75,
      };

      if (onAnalysisComplete) {
        onAnalysisComplete(analysis);
      }
    } catch (err: any) {
      console.error("Error analyzing report:", err);
      setError(err.message || "Failed to analyze report. Please check your authentication and try again.");
    } finally {
      setIsUploading(false);
      setIsAnalyzing(false);
    }
  };

  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const content = e.target?.result as string;
        resolve(content);
      };

      reader.onerror = () => {
        reject(new Error("Failed to read file"));
      };

      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        reader.readAsText(file);
      } else {
        // For PDF/DOCX, we'll extract text (simplified - in production use proper libraries)
        reader.readAsText(file);
      }
    });
  };

  const handleRemoveFile = () => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Upload className="h-6 w-6 text-primary" />
          <CardTitle>Upload Sprint Report</CardTitle>
        </div>
        <CardDescription>
          Upload your sprint report (PDF, DOCX, or TXT) for AI analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-2 border-dashed border-muted rounded-lg p-8 text-center hover:border-primary transition-colors"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-medium mb-1">Click to upload or drag and drop</p>
                <p className="text-sm text-muted-foreground">
                  PDF, DOCX, or TXT (max 10MB)
                </p>
              </div>
            </label>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-4 p-4 bg-muted rounded-lg"
          >
            <FileText className="h-8 w-8 text-primary" />
            <div className="flex-1">
              <p className="font-medium">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatFileSize(file.size)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRemoveFile}
              disabled={isUploading || isAnalyzing}
            >
              <X className="h-4 w-4" />
            </Button>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm"
          >
            {error}
          </motion.div>
        )}

        {file && (
          <Button
            onClick={handleUpload}
            className="w-full"
            disabled={isUploading || isAnalyzing}
          >
            {isUploading || isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isAnalyzing ? "Analyzing..." : "Uploading..."}
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Analyze Report
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}


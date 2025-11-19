"use client";

import { Suspense, ReactNode } from "react";
import { motion } from "framer-motion";

interface LazyLoadProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function LazyLoad({ children, fallback }: LazyLoadProps) {
  return (
    <Suspense
      fallback={
        fallback || (
          <div className="flex items-center justify-center p-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        )
      }
    >
      {children}
    </Suspense>
  );
}

// Lazy loaded components
export const LazyDashboard = () => {
  const SprintDashboard = require("@/components/dashboard/sprint-dashboard").SprintDashboard;
  return <SprintDashboard />;
};

export const LazyReports = () => {
  const ReportUploader = require("@/components/reports/report-uploader").ReportUploader;
  return <ReportUploader />;
};




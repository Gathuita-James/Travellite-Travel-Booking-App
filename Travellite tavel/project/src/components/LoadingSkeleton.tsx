import React from 'react';

interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className = '' }: LoadingSkeletonProps) {
  return (
    <div className={`animate-pulse bg-neutral-200 rounded ${className}`}></div>
  );
}

export function ScheduleCardSkeleton() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex-1 space-y-3">
          <LoadingSkeleton className="h-4 w-24" />
          <LoadingSkeleton className="h-6 w-32" />
          <LoadingSkeleton className="h-4 w-40" />
        </div>
        <div className="space-y-2">
          <LoadingSkeleton className="h-8 w-20" />
          <LoadingSkeleton className="h-10 w-24" />
        </div>
      </div>
    </div>
  );
}

export function SearchFormSkeleton() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <LoadingSkeleton className="h-12" />
        <LoadingSkeleton className="h-12" />
        <LoadingSkeleton className="h-12" />
        <LoadingSkeleton className="h-12" />
        <LoadingSkeleton className="h-12" />
      </div>
    </div>
  );
}
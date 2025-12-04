"use client";

import { 
  FileText, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Share2, 
  Download, 
  Trash2,
  AlertTriangle,
  Eye
} from "lucide-react";
import type { Document } from "@/lib/types";
import { Badge } from "@/components/UI";

interface DocumentCardProps {
  document: Document;
  onShare?: (documentId: string) => void;
  onDownload?: (documentId: string) => void;
  onDelete?: (documentId: string) => void;
  onView?: (documentId: string) => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { 
    month: "short", 
    day: "numeric", 
    year: "numeric" 
  });
};

const getStatusConfig = (status: Document["status"]) => {
  switch (status) {
    case "verified":
      return {
        icon: CheckCircle,
        text: "Verified",
        variant: "success" as const,
        color: "text-green",
      };
    case "pending":
      return {
        icon: Clock,
        text: "Pending",
        variant: "warning" as const,
        color: "text-yellow-dark",
      };
    case "rejected":
      return {
        icon: XCircle,
        text: "Rejected",
        variant: "error" as const,
        color: "text-red",
      };
    case "expired":
      return {
        icon: AlertTriangle,
        text: "Expired",
        variant: "error" as const,
        color: "text-red",
      };
  }
};

const getDocumentIcon = (category: Document["category"]) => {
  return FileText;
};

const getSourceBadge = (source?: Document["source"]) => {
  switch (source) {
    case "turbotax":
      return { text: "TurboTax", color: "bg-blue-100 text-blue-700" };
    case "credit_karma":
      return { text: "Credit Karma", color: "bg-purple-100 text-purple-700" };
    case "mint":
      return { text: "Mint", color: "bg-green-100 text-green-700" };
    case "intuit":
      return { text: "Intuit", color: "bg-primary-muted text-primary" };
    case "upload":
      return { text: "Uploaded", color: "bg-gray-100 text-gray-700" };
    case "manual":
      return { text: "Manual", color: "bg-gray-100 text-gray-700" };
    default:
      return null;
  }
};

export default function DocumentCard({
  document,
  onShare,
  onDownload,
  onDelete,
  onView,
}: DocumentCardProps) {
  const statusConfig = getStatusConfig(document.status);
  const StatusIcon = statusConfig.icon;
  const DocIcon = getDocumentIcon(document.category);
  const sourceBadge = getSourceBadge(document.source);

  // Check if document is expiring soon (within 30 days)
  const isExpiringSoon = document.expiresAt 
    ? new Date(document.expiresAt).getTime() - Date.now() < 30 * 24 * 60 * 60 * 1000
    : false;

  return (
    <div className="group card hover:border-primary transition-all duration-200">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary-muted">
          <DocIcon className="h-6 w-6 text-primary" strokeWidth={2} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {document.name}
              </h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs text-gray-500 capitalize">
                  {document.type.replace(/_/g, " ")}
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-xs text-gray-500">
                  {formatFileSize(document.fileSize)}
                </span>
                {sourceBadge && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${sourceBadge.color}`}>
                      {sourceBadge.text}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Status Badge */}
            <Badge variant={statusConfig.variant}>
              <StatusIcon className="h-3 w-3 mr-1" strokeWidth={2} />
              {statusConfig.text}
            </Badge>
          </div>

          {/* Description */}
          {document.description && (
            <p className="text-xs text-gray-600 mb-2 line-clamp-2">
              {document.description}
            </p>
          )}

          {/* Metadata */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Uploaded {formatDate(document.uploadedAt)}</span>
            {document.verifiedAt && (
              <>
                <span>•</span>
                <span>Verified {formatDate(document.verifiedAt)}</span>
              </>
            )}
            {document.expiresAt && (
              <>
                <span>•</span>
                <span className={isExpiringSoon ? "text-yellow-dark font-medium" : ""}>
                  Expires {formatDate(document.expiresAt)}
                </span>
              </>
            )}
          </div>

          {/* Shared With */}
          {document.sharedWith && document.sharedWith.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <Share2 className="h-3 w-3 text-gray-400" strokeWidth={2} />
              <span className="text-xs text-gray-600">
                Shared with {document.sharedWith.join(", ")}
              </span>
            </div>
          )}

          {/* Notes */}
          {document.notes && (
            <div className="mt-2 rounded-md bg-yellow-50 border border-yellow-200 px-3 py-2">
              <p className="text-xs text-yellow-900">{document.notes}</p>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-end gap-2 pt-4 border-t border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity">
        {onView && (
          <button
            onClick={() => onView(document.id)}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={2} />
            View
          </button>
        )}
        {onShare && (
          <button
            onClick={() => onShare(document.id)}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary-muted transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" strokeWidth={2} />
            Share
          </button>
        )}
        {onDownload && (
          <button
            onClick={() => onDownload(document.id)}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
            Download
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(document.id)}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium text-red hover:bg-red-muted transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
            Delete
          </button>
        )}
      </div>
    </div>
  );
}


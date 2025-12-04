"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, X, FileText, AlertCircle, CheckCircle } from "lucide-react";
import type { DocumentType, DocumentCategory, Document } from "@/lib/types";
import { Button } from "@/components/Button";

interface DocumentUploadProps {
  onUpload: (document: Document) => void;
  onCancel?: () => void;
  suggestedType?: DocumentType;
  suggestedCategory?: DocumentCategory;
}

const DOCUMENT_TYPES: { label: string; value: DocumentType; category: DocumentCategory }[] = [
  // Income Documents
  { label: "W-2 Form", value: "w2", category: "income" },
  { label: "Pay Stub", value: "paystub", category: "income" },
  { label: "1099 Form", value: "1099", category: "income" },
  { label: "Tax Return", value: "tax_return", category: "tax" },
  { label: "Bank Statement", value: "bank_statement", category: "assets" },
  { label: "Profit & Loss Statement", value: "profit_loss", category: "income" },
  { label: "Business License", value: "business_license", category: "income" },
  // Asset Documents
  { label: "Investment Statement", value: "investment_statement", category: "assets" },
  { label: "Retirement Statement", value: "retirement_statement", category: "assets" },
  { label: "Gift Letter", value: "gift_letter", category: "assets" },
  // Identity Documents
  { label: "Driver's License", value: "drivers_license", category: "identity" },
  { label: "Passport", value: "passport", category: "identity" },
  { label: "Social Security Card", value: "ssn_card", category: "identity" },
  { label: "Birth Certificate", value: "birth_certificate", category: "identity" },
  // Credit Documents
  { label: "Credit Report", value: "credit_report", category: "credit" },
  { label: "Bankruptcy Discharge", value: "bankruptcy_discharge", category: "credit" },
  // Property Documents
  { label: "Purchase Agreement", value: "purchase_agreement", category: "property" },
  { label: "Appraisal", value: "appraisal", category: "property" },
  { label: "Home Inspection", value: "home_inspection", category: "property" },
  { label: "Title Report", value: "title_report", category: "property" },
  { label: "HOA Documents", value: "hoa_docs", category: "property" },
  // Insurance
  { label: "Home Insurance", value: "home_insurance", category: "insurance" },
  { label: "Flood Insurance", value: "flood_insurance", category: "insurance" },
  // Other
  { label: "Other", value: "other", category: "other" },
];

export default function DocumentUpload({
  onUpload,
  onCancel,
  suggestedType,
  suggestedCategory,
}: DocumentUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState<DocumentType>(
    suggestedType || "other"
  );
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  }, []);

  const handleUpload = useCallback(async () => {
    if (!selectedFile) return;

    setUploading(true);

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const selectedDocType = DOCUMENT_TYPES.find((dt) => dt.value === documentType);

    const document: Document = {
      id: `doc-${Date.now()}`,
      name: selectedFile.name,
      type: documentType,
      category: selectedDocType?.category || "other",
      status: "pending",
      uploadedAt: new Date().toISOString(),
      fileSize: selectedFile.size,
      fileType: selectedFile.type,
      description: description || undefined,
      source: "upload",
      url: URL.createObjectURL(selectedFile), // Mock URL for demo
    };

    onUpload(document);
    setUploading(false);
    setSelectedFile(null);
    setDescription("");
  }, [selectedFile, documentType, description, onUpload]);

  const handleRemoveFile = useCallback(() => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="card">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Upload Document</h3>

      {!selectedFile ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative rounded-lg border-2 border-dashed transition-colors ${
            dragActive
              ? "border-primary bg-primary-muted"
              : "border-gray-300 bg-gray-50"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-muted">
              <Upload className="h-8 w-8 text-primary" strokeWidth={2} />
            </div>
            <p className="mb-2 text-sm font-medium text-gray-900">
              Drag and drop your file here
            </p>
            <p className="mb-4 text-xs text-gray-500">
              or click to browse from your computer
            </p>
            <p className="text-xs text-gray-400">
              PDF, JPG, PNG, DOC, DOCX up to 10MB
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-muted">
              <FileText className="h-5 w-5 text-primary" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(selectedFile.size)} • {selectedFile.type || "Unknown type"}
                  </p>
                </div>
                <button
                  onClick={handleRemoveFile}
                  disabled={uploading}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                >
                  <X className="h-5 w-5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Type Selection */}
      <div className="mt-4">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Document Type <span className="text-red">*</span>
        </label>
        <select
          value={documentType}
          onChange={(e) => setDocumentType(e.target.value as DocumentType)}
          disabled={uploading}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted disabled:opacity-50"
        >
          {DOCUMENT_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div className="mt-4">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Description (Optional)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={uploading}
          placeholder="Add any additional notes about this document..."
          rows={3}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted disabled:opacity-50"
        />
      </div>

      {/* Security Note */}
      <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-50 border border-blue-200 px-4 py-3">
        <AlertCircle className="h-4 w-4 flex-shrink-0 text-blue-700 mt-0.5" strokeWidth={2} />
        <p className="text-xs text-blue-900">
          Your documents are encrypted and stored securely. They will only be shared with lenders you explicitly authorize.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-end gap-3">
        {onCancel && (
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={uploading}
          >
            Cancel
          </Button>
        )}
        <Button
          variant="primary"
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          icon={uploading ? undefined : CheckCircle}
          iconPosition="left"
        >
          {uploading ? "Uploading..." : "Upload Document"}
        </Button>
      </div>
    </div>
  );
}


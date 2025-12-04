"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Shield,
  FileText,
  TrendingUp,
  AlertCircle,
  Filter,
  Download,
  Share2,
  CheckCircle,
  Clock,
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Badge } from "@/components/UI";
import DocumentCard from "@/components/DocumentCard";
import DocumentUpload from "@/components/DocumentUpload";
import type { Document, DocumentCategory, DocumentStatus } from "@/lib/types";

export default function DocumentsPage() {
  const router = useRouter();
  const { state, addDocument, updateDocument, deleteDocument, shareDocumentWithLender } = useApp();
  
  const [showUpload, setShowUpload] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<DocumentCategory | "all">("all");
  const [filterStatus, setFilterStatus] = useState<DocumentStatus | "all">("all");
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [documentToShare, setDocumentToShare] = useState<string | null>(null);

  useEffect(() => {
    if (!state.user) {
      router.push("/onboarding");
    }
  }, [state.user, router]);

  if (!state.user) {
    return null;
  }

  // Filter documents
  const filteredDocuments = useMemo(() => {
    return state.documents.filter((doc) => {
      const matchesSearch = doc.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
        doc.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = filterCategory === "all" || doc.category === filterCategory;
      const matchesStatus = filterStatus === "all" || doc.status === filterStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [state.documents, searchQuery, filterCategory, filterStatus]);

  // Group documents by category
  const documentsByCategory = useMemo(() => {
    const grouped: Record<DocumentCategory, Document[]> = {
      income: [],
      assets: [],
      identity: [],
      credit: [],
      property: [],
      tax: [],
      insurance: [],
      other: [],
    };

    filteredDocuments.forEach((doc) => {
      grouped[doc.category].push(doc);
    });

    return grouped;
  }, [filteredDocuments]);

  // Document stats
  const stats = useMemo(() => {
    const total = state.documents.length;
    const verified = state.documents.filter((d) => d.status === "verified").length;
    const pending = state.documents.filter((d) => d.status === "pending").length;
    const pendingRequests = state.documentRequests.filter((r) => !r.fulfilled).length;

    return { total, verified, pending, pendingRequests };
  }, [state.documents, state.documentRequests]);

  const handleUploadDocument = (document: Document) => {
    addDocument(document);
    setShowUpload(false);
  };

  const handleShareDocument = (documentId: string) => {
    setDocumentToShare(documentId);
    setShareModalOpen(true);
  };

  const handleShareWithLender = (lenderName: string) => {
    if (documentToShare) {
      shareDocumentWithLender(documentToShare, lenderName);
      setShareModalOpen(false);
      setDocumentToShare(null);
    }
  };

  const handleDownloadDocument = (documentId: string) => {
    // Mock download - in real app would trigger actual download
    const doc = state.documents.find((d) => d.id === documentId);
    if (doc) {
      console.log(`Downloading ${doc.name}`);
      // You could use: window.open(doc.url, '_blank');
    }
  };

  const handleDeleteDocument = (documentId: string) => {
    if (confirm("Are you sure you want to delete this document?")) {
      deleteDocument(documentId);
    }
  };

  const handleViewDocument = (documentId: string) => {
    // Mock view - in real app would open document viewer
    const doc = state.documents.find((d) => d.id === documentId);
    if (doc && doc.url) {
      window.open(doc.url, '_blank');
    }
  };

  const categories: { value: DocumentCategory | "all"; label: string }[] = [
    { value: "all", label: "All Categories" },
    { value: "income", label: "Income" },
    { value: "assets", label: "Assets" },
    { value: "identity", label: "Identity" },
    { value: "credit", label: "Credit" },
    { value: "property", label: "Property" },
    { value: "tax", label: "Tax" },
    { value: "insurance", label: "Insurance" },
    { value: "other", label: "Other" },
  ];

  const statuses: { value: DocumentStatus | "all"; label: string }[] = [
    { value: "all", label: "All Status" },
    { value: "verified", label: "Verified" },
    { value: "pending", label: "Pending" },
    { value: "rejected", label: "Rejected" },
    { value: "expired", label: "Expired" },
  ];

  return (
    <AppShell>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Document Vault
              </h2>
              <p className="text-gray-700">
                Securely store and manage all your mortgage documents in one place.
              </p>
            </div>
            <Button
              variant="primary"
              icon={Plus}
              iconPosition="left"
              onClick={() => setShowUpload(!showUpload)}
            >
              Upload Document
            </Button>
          </div>
        </div>

        {/* Security Banner */}
        <div className="mb-6 rounded-lg border border-primary bg-primary-muted p-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 flex-shrink-0 text-primary mt-0.5" strokeWidth={2} />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-primary-dark mb-1">
                Bank-Level Security
              </h3>
              <p className="text-xs text-primary-dark">
                Your documents are encrypted with 256-bit AES encryption and stored securely.
                Only you control who can access your documents.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
                <FileText className="h-5 w-5 text-primary" strokeWidth={2} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-sm text-gray-500">Total Documents</div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-muted">
                <CheckCircle className="h-5 w-5 text-green" strokeWidth={2} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.verified}</div>
            <div className="text-sm text-gray-500">Verified</div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-muted">
                <Clock className="h-5 w-5 text-yellow-dark" strokeWidth={2} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.pending}</div>
            <div className="text-sm text-gray-500">Pending Review</div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                <AlertCircle className="h-5 w-5 text-blue-700" strokeWidth={2} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</div>
            <div className="text-sm text-gray-500">Pending Requests</div>
          </div>
        </div>

        {/* Document Requests */}
        {state.documentRequests.filter((r) => !r.fulfilled).length > 0 && (
          <div className="mb-6 card bg-yellow-50 border-yellow-200">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-yellow-dark mt-0.5" strokeWidth={2} />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Document Requests
                </h3>
                <p className="text-xs text-gray-600">
                  Lenders have requested the following documents:
                </p>
              </div>
            </div>
            <div className="space-y-2">
              {state.documentRequests
                .filter((r) => !r.fulfilled)
                .slice(0, 3)
                .map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between rounded-lg bg-white border border-gray-200 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={request.lenderLogo || "https://via.placeholder.com/32"}
                        alt={request.lenderName}
                        className="h-8 w-8 rounded object-contain"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {request.description}
                        </div>
                        <div className="text-xs text-gray-500">
                          Requested by {request.lenderName} • Due{" "}
                          {new Date(request.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        request.priority === "high"
                          ? "error"
                          : request.priority === "medium"
                          ? "warning"
                          : "default"
                      }
                    >
                      {request.priority} priority
                    </Badge>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Upload Form */}
        {showUpload && (
          <div className="mb-6">
            <DocumentUpload
              onUpload={handleUploadDocument}
              onCancel={() => setShowUpload(false)}
            />
          </div>
        )}

        {/* Search and Filters */}
        <div className="mb-6 card">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                strokeWidth={2}
              />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" strokeWidth={2} />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as DocumentCategory | "all")}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as DocumentStatus | "all")}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Documents by Category */}
        {filteredDocuments.length === 0 ? (
          <div className="card text-center py-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <FileText className="h-8 w-8 text-gray-400" strokeWidth={2} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              No Documents Found
            </h3>
            <p className="mb-4 text-sm text-gray-600">
              {searchQuery || filterCategory !== "all" || filterStatus !== "all"
                ? "Try adjusting your search or filters"
                : "Get started by uploading your first document"}
            </p>
            {!showUpload && (
              <Button
                variant="primary"
                icon={Plus}
                iconPosition="left"
                onClick={() => setShowUpload(true)}
              >
                Upload Document
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {(Object.entries(documentsByCategory) as [DocumentCategory, Document[]][])
              .filter(([_, docs]) => docs.length > 0)
              .map(([category, docs]) => (
                <div key={category}>
                  <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900 capitalize">
                    <FileText className="h-5 w-5 text-primary" strokeWidth={2} />
                    {category} Documents
                    <Badge variant="default">{docs.length}</Badge>
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {docs.map((doc) => (
                      <DocumentCard
                        key={doc.id}
                        document={doc}
                        onShare={handleShareDocument}
                        onDownload={handleDownloadDocument}
                        onDelete={handleDeleteDocument}
                        onView={handleViewDocument}
                      />
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Share Modal */}
        {shareModalOpen && documentToShare && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="card max-w-md w-full mx-4">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Share Document
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                Select a lender to share this document with:
              </p>
              <div className="space-y-2 mb-6">
                {state.lenderOffers.length > 0 ? (
                  state.lenderOffers.map((offer) => (
                    <button
                      key={offer.id}
                      onClick={() => handleShareWithLender(offer.lenderName)}
                      className="w-full flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-left hover:border-primary hover:bg-primary-muted transition-colors"
                    >
                      {offer.lenderLogo && (
                        <img
                          src={offer.lenderLogo}
                          alt={offer.lenderName}
                          className="h-8 w-8 rounded object-contain"
                        />
                      )}
                      <span className="font-medium text-gray-900">
                        {offer.lenderName}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No lenders available yet. Get loan offers first.
                  </p>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShareModalOpen(false);
                    setDocumentToShare(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}


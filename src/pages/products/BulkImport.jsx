import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Upload,
  X,
  FileSpreadsheet,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Package,
  ChevronRight,
} from 'lucide-react';
import useToast from '../../hooks/useToast';
import { cn } from '../../utils/classNames';

// Columns reference list for the instructions block
const EXPECTED_COLUMNS = [
  'Name', 'SKU', 'Category', 'Price', 'SalePrice',
  'StockQuantity', 'Description', 'Benefits', 'UsageInstructions',
  'Weight', 'Status', 'IsFeatured', 'Stone', 'Planet',
  'Chakra', 'Element', 'VastuUse', 'ColorVariants',
];

// Simulated import result for demo
function simulateImport() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        imported: 14,
        skipped: 2,
        errors: [
          { row: 3, message: 'SKU "AM-CL-99" already exists in the system.' },
          { row: 11, message: 'Price must be a positive number — found "free".' },
          { row: 15, message: 'Category "Cosmic Orbs" does not exist.' },
        ],
      });
    }, 2800); // simulate network + processing time
  });
}

export default function BulkImport() {
  const { addToast } = useToast();

  // Upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Import process state
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState(null); // null = upload view, object = result view

  // ─── File handling ────────────────────────────────────────────────────────
  const validateFile = (file) => {
    const validType =
      file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      file.name.endsWith('.xlsx');
    return validType;
  };

  const handleFilesSelect = (files) => {
    const file = files[0];
    if (!file) return;
    if (!validateFile(file)) {
      addToast('Only .xlsx files are accepted.', 'error');
      return;
    }
    setSelectedFile(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files?.length) {
      handleFilesSelect(Array.from(e.dataTransfer.files));
    }
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // ─── Import action ────────────────────────────────────────────────────────
  const handleImport = async () => {
    if (!selectedFile) return;
    setIsImporting(true);

    try {
      // Placeholder — swap for real multipart POST when API is wired
      const result = await simulateImport();
      setImportResult(result);

      if (result.errors?.length > 0) {
        addToast(`Import completed with ${result.errors.length} error(s) — ${result.imported} products imported`, 'warning');
      } else {
        addToast(`Import completed — ${result.imported} products imported`, 'success');
      }
    } catch {
      addToast('Something went wrong — please try again', 'error');
    } finally {
      setIsImporting(false);
    }
  };

  // ─── Reset ────────────────────────────────────────────────────────────────
  const handleReset = () => {
    setSelectedFile(null);
    setImportResult(null);
  };

  // ─── Template download (placeholder) ─────────────────────────────────────
  const handleDownloadTemplate = () => {
    // Real implementation: GET /admin/products/bulk-import/template
    addToast('Template download will be available once the API is wired.', 'info');
  };

  // ─── RESULT VIEW ──────────────────────────────────────────────────────────
  if (importResult) {
    const { imported, skipped, errors } = importResult;
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
          <span>Admin</span>
          <ChevronRight className="h-3.5 w-3.5 text-admin-text-disabled" />
          <Link to="/products" className="hover:text-admin-brand transition-colors">Products</Link>
          <ChevronRight className="h-3.5 w-3.5 text-admin-text-disabled" />
          <span className="text-admin-text-primary">Bulk Import — Results</span>
        </div>

        <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight">Import Results</h1>

        {/* Summary Strip */}
        <div className="rounded-lg border border-admin-border bg-admin-surface shadow-sm overflow-hidden">
          <div className="divide-y divide-admin-border">
            {/* Imported count */}
            <div className={cn(
              "flex items-center gap-4 px-6 py-4",
              imported > 0 ? "bg-admin-success-bg" : "bg-admin-bg"
            )}>
              <div className={cn(
                "rounded-full p-2 flex-shrink-0",
                imported > 0 ? "bg-admin-success/15" : "bg-admin-bg"
              )}>
                <CheckCircle className={cn(
                  "h-6 w-6",
                  imported > 0 ? "text-admin-success" : "text-admin-text-disabled"
                )} />
              </div>
              <div>
                <p className={cn(
                  "text-lg font-bold",
                  imported > 0 ? "text-admin-success" : "text-admin-text-secondary"
                )}>
                  {imported} product{imported !== 1 ? 's' : ''} imported successfully
                </p>
                <p className="text-xs text-admin-text-secondary mt-0.5">
                  These are now visible in your product catalogue.
                </p>
              </div>
            </div>

            {/* Skipped count — only if > 0 */}
            {skipped > 0 && (
              <div className="flex items-center gap-4 px-6 py-4 bg-admin-warning-bg">
                <div className="rounded-full p-2 bg-admin-warning/15 flex-shrink-0">
                  <AlertTriangle className="h-6 w-6 text-admin-warning" />
                </div>
                <div>
                  <p className="text-base font-bold text-admin-warning">
                    {skipped} row{skipped !== 1 ? 's' : ''} skipped
                  </p>
                  <p className="text-xs text-admin-text-secondary mt-0.5">
                    These rows were skipped due to missing required fields or duplicate SKUs.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Error Table — only if errors exist */}
        {errors?.length > 0 && (
          <div className="rounded-lg border border-admin-danger/30 bg-admin-surface shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-admin-danger/20 bg-admin-danger-bg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-admin-danger flex-shrink-0" />
              <h2 className="text-base font-bold text-admin-danger">
                {errors.length} Row Error{errors.length !== 1 ? 's' : ''} — Fix and Re-upload
              </h2>
            </div>

            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="min-w-full divide-y divide-admin-border">
                <thead className="bg-admin-bg">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider w-32">
                      Row #
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
                      Error Message
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-admin-surface divide-y divide-admin-border">
                  {errors.map((err, idx) => (
                    <tr key={idx} className="bg-admin-danger-bg/60 hover:bg-admin-danger-bg">
                      <td className="px-6 py-3 whitespace-nowrap text-sm font-bold text-admin-danger font-mono">
                        Row {err.row}
                      </td>
                      <td className="px-6 py-3 text-sm text-admin-text-primary">
                        {err.message}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked */}
            <div className="block sm:hidden divide-y divide-admin-border">
              {errors.map((err, idx) => (
                <div key={idx} className="px-4 py-3 bg-admin-danger-bg/60 space-y-1">
                  <p className="text-xs font-bold text-admin-danger font-mono uppercase tracking-wide">
                    Row {err.row}
                  </p>
                  <p className="text-sm text-admin-text-primary">{err.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-secondary font-semibold text-sm h-11 px-5 transition-colors"
          >
            <Upload className="h-4 w-4" />
            Import Another File
          </button>

          {imported > 0 && (
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-admin-brand hover:bg-admin-brand/90 text-white font-semibold text-sm h-11 px-5 shadow transition-colors"
            >
              <Package className="h-4 w-4" />
              View Products
            </Link>
          )}
        </div>
      </div>
    );
  }

  // ─── UPLOAD VIEW ──────────────────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumb + Heading */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-admin-text-secondary uppercase tracking-wider">
          <span>Admin</span>
          <ChevronRight className="h-3.5 w-3.5 text-admin-text-disabled" />
          <Link to="/products" className="hover:text-admin-brand transition-colors">Products</Link>
          <ChevronRight className="h-3.5 w-3.5 text-admin-text-disabled" />
          <span className="text-admin-text-primary">Bulk Import</span>
        </div>
        <h1 className="text-2xl font-bold text-admin-text-primary tracking-tight mt-1">Bulk Import Products</h1>
        <p className="text-sm text-admin-text-secondary mt-1">
          Import multiple products at once using an Excel file.
        </p>
      </div>

      {/* Main Card */}
      <div className="rounded-lg border border-admin-border bg-admin-surface shadow-sm">

        {/* ── Instructions Block ── */}
        <div className="px-6 pt-6 pb-5 border-b border-admin-border">
          <h2 className="text-sm font-bold text-admin-text-primary mb-3 flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-admin-text-secondary" />
            Expected Spreadsheet Columns
          </h2>
          <p className="text-xs text-admin-text-secondary mb-4 leading-relaxed">
            Your <code className="bg-admin-bg px-1.5 py-0.5 rounded text-admin-text-primary font-mono text-[11px]">.xlsx</code> file
            must include a header row with the following columns (order matters for template-based imports):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {EXPECTED_COLUMNS.map((col, idx) => (
              <span
                key={col}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold bg-admin-bg text-admin-text-primary border border-admin-border rounded px-2 py-0.5"
              >
                <span className="text-admin-text-disabled font-normal">{idx + 1}.</span>
                {col}
              </span>
            ))}
          </div>
        </div>

        {/* ── Download Template ── */}
        <div className="px-6 py-5 border-b border-admin-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-admin-text-primary">Download Starter Template</p>
            <p className="text-xs text-admin-text-secondary mt-0.5">
              Pre-formatted Excel file with all required columns and sample data.
            </p>
          </div>
          <button
            onClick={handleDownloadTemplate}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-admin-border bg-admin-surface hover:bg-admin-bg text-admin-text-primary font-semibold text-sm h-10 px-4 flex-shrink-0 transition-colors"
          >
            <Download className="h-4 w-4 text-admin-text-secondary" />
            Download Template
          </button>
        </div>

        {/* ── File Uploader ── */}
        <div className="px-6 py-6 space-y-4">
          <label className="block text-xs font-semibold text-admin-text-secondary uppercase tracking-wider mb-2">
            Upload File
          </label>

          {!selectedFile ? (
            /* Drop Zone */
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3",
                isDragActive
                  ? "border-admin-brand bg-admin-brand-light"
                  : "border-admin-border hover:border-admin-brand hover:bg-admin-bg"
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                onChange={(e) => handleFilesSelect(Array.from(e.target.files))}
                className="hidden"
                aria-label="Upload Excel file"
              />

              <div className={cn(
                "rounded-full p-4 transition-colors",
                isDragActive ? "bg-admin-brand/10" : "bg-admin-bg"
              )}>
                <Upload className={cn(
                  "h-7 w-7 transition-colors",
                  isDragActive ? "text-admin-brand" : "text-admin-text-disabled"
                )} />
              </div>

              <div>
                <p className="text-sm font-semibold text-admin-text-primary">
                  {isDragActive ? 'Drop your file here' : 'Drag & drop or click to browse'}
                </p>
                <p className="text-xs text-admin-text-secondary mt-1">
                  Only <span className="font-semibold text-admin-text-primary">.xlsx</span> files accepted
                </p>
              </div>
            </div>
          ) : (
            /* Selected File Preview */
            <div className="border border-admin-border rounded-lg bg-admin-bg px-5 py-4 flex items-center gap-4">
              <div className="rounded-lg bg-admin-success-bg p-2.5 flex-shrink-0">
                <FileSpreadsheet className="h-7 w-7 text-admin-success" />
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm font-semibold text-admin-text-primary truncate">{selectedFile.name}</p>
                <p className="text-xs text-admin-text-secondary mt-0.5">{formatBytes(selectedFile.size)}</p>
              </div>
              <button
                onClick={() => setSelectedFile(null)}
                aria-label="Remove selected file"
                className="p-2 rounded-lg text-admin-text-secondary hover:text-admin-danger hover:bg-admin-danger-bg transition-colors flex-shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Progress Bar — visible only while importing */}
          {isImporting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-admin-text-secondary">
                <span>Processing file…</span>
                <span className="text-admin-brand animate-pulse">Please wait</span>
              </div>
              <div className="h-1.5 w-full bg-admin-bg rounded-full overflow-hidden">
                <div className="h-full bg-admin-brand rounded-full animate-[indeterminate_1.5s_ease-in-out_infinite] w-2/5" />
              </div>
            </div>
          )}
        </div>

        {/* ── Submit Footer ── */}
        <div className="px-6 py-5 border-t border-admin-border bg-admin-bg rounded-b-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-admin-text-secondary text-center sm:text-left">
            Large files may take several seconds to process. Don't close this page.
          </p>

          <button
            onClick={handleImport}
            disabled={!selectedFile || isImporting}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-lg font-semibold text-sm h-11 px-6 shadow transition-all w-full sm:w-auto",
              selectedFile && !isImporting
                ? "bg-admin-brand hover:bg-admin-brand/90 text-white"
                : "bg-admin-bg border border-admin-border text-admin-text-disabled cursor-not-allowed"
            )}
          >
            {isImporting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Importing…
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Import Products
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info footer */}
      <p className="text-center text-xs text-admin-text-disabled">
        After import, you can review any errors and re-upload a corrected file.
      </p>
    </div>
  );
}

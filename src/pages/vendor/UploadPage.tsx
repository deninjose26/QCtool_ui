import { useState, useCallback } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { NetworkStatus } from "@/components/ui/network-status";
import { UploadFile } from "@/lib/mockData";
import { 
  Upload, 
  FileImage, 
  X, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle,
  CheckCircle,
  Loader2
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const UploadPage = () => {
  const { toast } = useToast();
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Simulate file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const newFiles: UploadFile[] = Array.from(selectedFiles).map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      status: 'waiting' as const,
      progress: 0,
      uploadedChunks: 0,
      totalChunks: Math.ceil(file.size / (5 * 1024 * 1024)), // 5MB chunks
    }));

    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = e.dataTransfer.files;
    const tiffFiles = Array.from(droppedFiles).filter(f => 
      f.name.toLowerCase().endsWith('.tiff') || f.name.toLowerCase().endsWith('.tif')
    );

    if (tiffFiles.length !== droppedFiles.length) {
      toast({
        title: "Invalid Files",
        description: "Only TIFF files are allowed.",
        variant: "destructive",
      });
    }

    const newFiles: UploadFile[] = tiffFiles.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      status: 'waiting' as const,
      progress: 0,
      uploadedChunks: 0,
      totalChunks: Math.ceil(file.size / (5 * 1024 * 1024)),
    }));

    setFiles(prev => [...prev, ...newFiles]);
  }, [toast]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const startUpload = () => {
    setIsUploading(true);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setFiles(prevFiles => {
        const updated = prevFiles.map(file => {
          if (file.status === 'waiting' || file.status === 'uploading') {
            const newProgress = Math.min(file.progress + Math.random() * 15, 100);
            const newChunks = Math.floor((newProgress / 100) * file.totalChunks);
            
            return {
              ...file,
              status: newProgress >= 100 ? 'completed' as const : 'uploading' as const,
              progress: newProgress,
              uploadedChunks: newChunks,
            };
          }
          return file;
        });

        // Check if all complete
        if (updated.every(f => f.status === 'completed' || f.status === 'failed')) {
          clearInterval(interval);
          setIsUploading(false);
        }

        return updated;
      });
    }, 500);
  };

  const pauseUpload = () => {
    setIsUploading(false);
    setFiles(files.map(f => 
      f.status === 'uploading' ? { ...f, status: 'paused' as const } : f
    ));
  };

  const retryFailed = () => {
    setFiles(files.map(f => 
      f.status === 'failed' ? { ...f, status: 'waiting' as const, progress: 0 } : f
    ));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  };

  const completedCount = files.filter(f => f.status === 'completed').length;
  const failedCount = files.filter(f => f.status === 'failed').length;
  const overallProgress = files.length > 0 
    ? files.reduce((sum, f) => sum + f.progress, 0) / files.length 
    : 0;

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Upload Files" 
        description="Upload original TIFF files for the selected batch"
      >
        <NetworkStatus />
      </PageHeader>

      {/* Warning Banner */}
      {isUploading && (
        <Alert className="mb-6 border-warning bg-warning/10">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning">
            <strong>Do NOT close this tab while uploading.</strong> Your progress is being saved.
          </AlertDescription>
        </Alert>
      )}

      {/* Upload Zone */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div
            className={`upload-zone ${isDragging ? 'dragover' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Drop TIFF files here</p>
            <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
            <input
              type="file"
              accept=".tiff,.tif"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input">
              <Button variant="outline" asChild>
                <span>Select Files</span>
              </Button>
            </label>
            <p className="text-xs text-muted-foreground mt-4">
              Max 35 MB per file • Up to 2,500 images per batch • TIFF format only
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {files.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Upload Progress</CardTitle>
              <p className="text-sm text-muted-foreground">
                {completedCount} of {files.length} files completed
                {failedCount > 0 && ` • ${failedCount} failed`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {failedCount > 0 && (
                <Button variant="outline" size="sm" onClick={retryFailed} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Retry Failed
                </Button>
              )}
              {isUploading ? (
                <Button variant="outline" size="sm" onClick={pauseUpload} className="gap-2">
                  <Pause className="h-4 w-4" />
                  Pause
                </Button>
              ) : (
                <Button size="sm" onClick={startUpload} className="gap-2" disabled={completedCount === files.length}>
                  <Play className="h-4 w-4" />
                  {files.some(f => f.status === 'paused') ? 'Resume' : 'Start Upload'}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* Overall Progress */}
            <div className="mb-6 p-4 rounded-lg bg-muted/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} className="h-3" />
            </div>

            {/* File List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-4 p-3 rounded-lg border border-border">
                  <div className="shrink-0">
                    {file.status === 'completed' ? (
                      <CheckCircle className="h-5 w-5 text-success" />
                    ) : file.status === 'uploading' ? (
                      <Loader2 className="h-5 w-5 text-info animate-spin" />
                    ) : file.status === 'failed' ? (
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                    ) : (
                      <FileImage className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <div className="flex items-center gap-2">
                        <StatusBadge variant={getStatusVariant(file.status)}>
                          {formatStatus(file.status)}
                        </StatusBadge>
                        <span className="text-xs text-muted-foreground">{formatFileSize(file.size)}</span>
                      </div>
                    </div>
                    <Progress value={file.progress} className="h-1.5" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Chunk {file.uploadedChunks} of {file.totalChunks}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={() => removeFile(file.id)}
                    disabled={file.status === 'uploading'}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safe to Close */}
      {files.length > 0 && completedCount === files.length && (
        <Alert className="mt-6 border-success bg-success/10">
          <CheckCircle className="h-4 w-4 text-success" />
          <AlertDescription className="text-success">
            <strong>Upload Complete!</strong> It is now safe to close this browser tab.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default UploadPage;

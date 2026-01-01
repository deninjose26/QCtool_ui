import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockBatches, mockUsers } from "@/lib/mockData";
import { Upload, CheckCircle, XCircle, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const MonitoringPage = () => {
  const vendors = mockUsers.filter(u => u.role === 'vendor');
  
  const vendorStats = vendors.map(vendor => {
    const vendorBatches = mockBatches.filter(b => b.vendorId === vendor.id);
    const totalImages = vendorBatches.reduce((sum, b) => sum + b.imageCount, 0);
    const uploadedImages = vendorBatches.reduce((sum, b) => sum + b.uploadedCount, 0);
    const approvedImages = vendorBatches.reduce((sum, b) => sum + b.approvedCount, 0);
    const rejectedImages = vendorBatches.reduce((sum, b) => sum + b.rejectedCount, 0);
    
    return {
      ...vendor,
      batchCount: vendorBatches.length,
      totalImages,
      uploadedImages,
      approvedImages,
      rejectedImages,
      approvalRate: uploadedImages > 0 ? Math.round((approvedImages / uploadedImages) * 100) : 0,
    };
  });

  const totalUploaded = mockBatches.reduce((sum, b) => sum + b.uploadedCount, 0);
  const totalApproved = mockBatches.reduce((sum, b) => sum + b.approvedCount, 0);
  const totalRejected = mockBatches.reduce((sum, b) => sum + b.rejectedCount, 0);
  const inProgress = mockBatches.filter(b => b.status === 'uploading' || b.status === 'qc_in_progress').length;

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Monitoring" 
        description="Real-time overview of upload and QC activity"
      />

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Total Uploaded"
          value={totalUploaded.toLocaleString()}
          icon={Upload}
          subtitle="Images processed"
        />
        <StatCard
          title="Approved"
          value={totalApproved.toLocaleString()}
          icon={CheckCircle}
          subtitle={`${Math.round((totalApproved / totalUploaded) * 100)}% approval rate`}
        />
        <StatCard
          title="Rejected"
          value={totalRejected.toLocaleString()}
          icon={XCircle}
          subtitle="Requires re-upload"
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          icon={Clock}
          subtitle="Active batches"
        />
      </div>

      {/* Vendor Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Vendor Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {vendorStats.map((vendor) => (
              <div key={vendor.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{vendor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {vendor.batchCount} batches • {vendor.totalImages.toLocaleString()} images
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">{vendor.approvalRate}% approved</p>
                    <p className="text-sm text-muted-foreground">
                      {vendor.approvedImages.toLocaleString()} / {vendor.uploadedImages.toLocaleString()}
                    </p>
                  </div>
                </div>
                <Progress value={vendor.approvalRate} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonitoringPage;

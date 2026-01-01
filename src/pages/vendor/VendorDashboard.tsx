import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { NetworkStatus } from "@/components/ui/network-status";
import { mockBatches } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Upload, FolderOpen, CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const VendorDashboard = () => {
  const { user } = useAuth();
  
  const vendorBatches = mockBatches.filter(b => b.vendorId === user?.id);
  const uploadingBatches = vendorBatches.filter(b => b.status === 'uploading');
  const completedBatches = vendorBatches.filter(b => b.status !== 'uploading');
  const totalUploaded = vendorBatches.reduce((sum, b) => sum + b.uploadedCount, 0);
  const totalApproved = vendorBatches.reduce((sum, b) => sum + b.approvedCount, 0);
  const totalRejected = vendorBatches.reduce((sum, b) => sum + b.rejectedCount, 0);

  // Simulate today's upload volume
  const todayUploadGB = 45.8;

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Vendor Dashboard" 
        description="Upload status and batch overview"
      >
        <NetworkStatus />
      </PageHeader>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Today's Upload"
          value={`${todayUploadGB} GB`}
          icon={Upload}
          subtitle="Data uploaded today"
        />
        <StatCard
          title="Active Batches"
          value={uploadingBatches.length}
          icon={FolderOpen}
          subtitle="Currently uploading"
        />
        <StatCard
          title="Images Approved"
          value={totalApproved.toLocaleString()}
          icon={CheckCircle}
          subtitle="QC approved"
        />
        <StatCard
          title="Images Rejected"
          value={totalRejected.toLocaleString()}
          icon={AlertTriangle}
          subtitle="Needs attention"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1">Create New Batch</h3>
                <p className="text-sm text-muted-foreground">Start a new upload batch</p>
              </div>
              <Link to="/vendor/create-batch">
                <Button className="gap-2">
                  <FolderOpen className="h-4 w-4" />
                  Create Batch
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1">Continue Upload</h3>
                <p className="text-sm text-muted-foreground">{uploadingBatches.length} batches in progress</p>
              </div>
              <Link to="/vendor/upload">
                <Button variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" />
                  Resume Upload
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Batches */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Batches</CardTitle>
          <Link to="/vendor/history">
            <Button variant="ghost" size="sm" className="gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>Bahi Name</th>
                  <th>Record Owner</th>
                  <th>Images</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {vendorBatches.slice(0, 5).map((batch) => (
                  <tr key={batch.id}>
                    <td className="font-mono text-sm">{batch.id}</td>
                    <td className="font-medium">{batch.bahiName}</td>
                    <td>{batch.recordOwnerName}</td>
                    <td>{batch.uploadedCount} / {batch.imageCount}</td>
                    <td>
                      <StatusBadge variant={getStatusVariant(batch.status)}>
                        {formatStatus(batch.status)}
                      </StatusBadge>
                    </td>
                    <td className="text-muted-foreground">{batch.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorDashboard;

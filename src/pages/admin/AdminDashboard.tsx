import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches, mockUsers } from "@/lib/mockData";
import { ClipboardCheck, Users, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const readyForQC = mockBatches.filter(b => b.status === 'ready_for_qc').length;
  const qcInProgress = mockBatches.filter(b => b.status === 'qc_in_progress').length;
  const qcCompleted = mockBatches.filter(b => b.status === 'qc_completed').length;
  const totalUsers = mockUsers.length;

  const pendingBatches = mockBatches.filter(b => b.status === 'ready_for_qc').slice(0, 5);

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Admin Dashboard" 
        description="Manage QC allocations and system users"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Ready for QC"
          value={readyForQC}
          icon={ClipboardCheck}
          subtitle="Awaiting allocation"
        />
        <StatCard
          title="QC In Progress"
          value={qcInProgress}
          icon={Clock}
          subtitle="Being reviewed"
        />
        <StatCard
          title="QC Completed"
          value={qcCompleted}
          icon={CheckCircle}
          subtitle="Fully reviewed"
        />
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          subtitle="All roles"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1">Allocate QC</h3>
                <p className="text-sm text-muted-foreground">{readyForQC} batches ready for allocation</p>
              </div>
              <Link to="/admin/allocate">
                <Button className="gap-2">
                  <ClipboardCheck className="h-4 w-4" />
                  Allocate Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1">Manage Users</h3>
                <p className="text-sm text-muted-foreground">Create and manage system users</p>
              </div>
              <Link to="/admin/users">
                <Button variant="outline" className="gap-2">
                  <Users className="h-4 w-4" />
                  Manage Users
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending QC Allocations */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Pending QC Allocations</CardTitle>
          <Link to="/admin/allocate">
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
                  <th>Vendor</th>
                  <th>Source</th>
                  <th>Record Owner</th>
                  <th>Images</th>
                  <th>Uploaded</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {pendingBatches.map((batch) => (
                  <tr key={batch.id}>
                    <td className="font-mono text-sm">{batch.id}</td>
                    <td>{batch.vendorName}</td>
                    <td>{batch.sourceName}</td>
                    <td>{batch.recordOwnerName}</td>
                    <td>{batch.imageCount}</td>
                    <td className="text-muted-foreground">{batch.uploadedAt}</td>
                    <td>
                      <StatusBadge variant={getStatusVariant(batch.status)}>
                        {formatStatus(batch.status)}
                      </StatusBadge>
                    </td>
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

export default AdminDashboard;

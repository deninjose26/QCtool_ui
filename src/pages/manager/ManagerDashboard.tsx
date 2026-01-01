import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockVendorAllocations, mockBatches, mockUsers } from "@/lib/mockData";
import { Building2, Users, Upload, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ManagerDashboard = () => {
  const activeVendors = mockUsers.filter(u => u.role === 'vendor' && u.status === 'active').length;
  const activeAllocations = mockVendorAllocations.filter(a => a.status === 'active').length;
  const todayUploads = mockBatches.filter(b => b.createdAt === '2024-06-25').length;
  const pendingQC = mockBatches.filter(b => b.status === 'ready_for_qc').length;

  const recentAllocations = mockVendorAllocations.slice(0, 5);

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Manager Dashboard" 
        description="Overview of vendor allocations and system activity"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Active Vendors"
          value={activeVendors}
          icon={Users}
          subtitle="Currently assigned"
        />
        <StatCard
          title="Active Allocations"
          value={activeAllocations}
          icon={Building2}
          subtitle="Source-Location pairs"
        />
        <StatCard
          title="Today's Uploads"
          value={todayUploads}
          icon={Upload}
          subtitle="Batches created"
        />
        <StatCard
          title="Pending QC"
          value={pendingQC}
          icon={TrendingUp}
          subtitle="Awaiting allocation"
        />
      </div>

      {/* Recent Allocations */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Vendor Allocations</CardTitle>
          <Link to="/manager/vendor-allocation">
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
                  <th>Source</th>
                  <th>Location</th>
                  <th>Record Owner</th>
                  <th>Assigned Vendor</th>
                  <th>Status</th>
                  <th>Allocated On</th>
                </tr>
              </thead>
              <tbody>
                {recentAllocations.map((allocation) => (
                  <tr key={allocation.id}>
                    <td className="font-medium">{allocation.sourceName}</td>
                    <td>{allocation.locationName}</td>
                    <td>{allocation.recordOwnerName}</td>
                    <td>{allocation.vendorName}</td>
                    <td>
                      <StatusBadge variant={getStatusVariant(allocation.status)}>
                        {formatStatus(allocation.status)}
                      </StatusBadge>
                    </td>
                    <td className="text-muted-foreground">{allocation.allocatedAt}</td>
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

export default ManagerDashboard;

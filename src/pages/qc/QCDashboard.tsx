import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { ClipboardCheck, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const QCDashboard = () => {
  const { user } = useAuth();
  const assignedBatches = mockBatches.filter(b => b.qcUserId === user?.id);
  const pending = assignedBatches.filter(b => b.status === 'qc_in_progress').length;
  const completed = assignedBatches.filter(b => b.status === 'qc_completed').length;
  const totalReviewed = assignedBatches.reduce((sum, b) => sum + b.approvedCount + b.rejectedCount, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader title="QC Dashboard" description="Your assigned quality control tasks" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatCard title="Pending Tasks" value={pending} icon={Clock} subtitle="In progress" />
        <StatCard title="Completed" value={completed} icon={CheckCircle} subtitle="Batches reviewed" />
        <StatCard title="Images Reviewed" value={totalReviewed.toLocaleString()} icon={ClipboardCheck} subtitle="Total reviewed" />
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Assigned Batches</CardTitle>
          <Link to="/qc/tasks"><Button variant="ghost" size="sm" className="gap-1">View All <ArrowRight className="h-4 w-4" /></Button></Link>
        </CardHeader>
        <CardContent>
          <table className="data-table">
            <thead><tr><th>Batch ID</th><th>Vendor</th><th>Source</th><th>Images</th><th>Progress</th><th>Status</th></tr></thead>
            <tbody>
              {assignedBatches.slice(0, 5).map((b) => (
                <tr key={b.id}>
                  <td className="font-mono text-sm">{b.id}</td>
                  <td>{b.vendorName}</td>
                  <td>{b.sourceName}</td>
                  <td>{b.imageCount}</td>
                  <td>{b.approvedCount + b.rejectedCount} / {b.imageCount}</td>
                  <td><StatusBadge variant={getStatusVariant(b.status)}>{formatStatus(b.status)}</StatusBadge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default QCDashboard;

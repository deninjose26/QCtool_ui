import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

const QCTasksPage = () => {
  const { user } = useAuth();
  const assignedBatches = mockBatches.filter(b => b.qcUserId === user?.id);

  return (
    <div className="animate-fade-in">
      <PageHeader title="QC Tasks" description="Batches assigned for quality control" />
      <Card>
        <CardContent className="pt-6">
          <table className="data-table">
            <thead><tr><th>Batch ID</th><th>Vendor</th><th>Source</th><th>Record Owner</th><th>Images</th><th>Reviewed</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {assignedBatches.map((b) => (
                <tr key={b.id}>
                  <td className="font-mono text-sm">{b.id}</td>
                  <td>{b.vendorName}</td>
                  <td>{b.sourceName}</td>
                  <td>{b.recordOwnerName}</td>
                  <td>{b.imageCount}</td>
                  <td>{b.approvedCount + b.rejectedCount}</td>
                  <td><StatusBadge variant={getStatusVariant(b.status)}>{formatStatus(b.status)}</StatusBadge></td>
                  <td><Link to={`/qc/viewer?batch=${b.id}`}><Button size="sm" className="gap-1"><Eye className="h-4 w-4" />Review</Button></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default QCTasksPage;

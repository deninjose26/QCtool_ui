import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";

const QCHistoryPage = () => {
  const { user } = useAuth();
  const completedBatches = mockBatches.filter(b => b.qcUserId === user?.id && b.status === 'qc_completed');

  return (
    <div className="animate-fade-in">
      <PageHeader title="QC History" description="Completed quality control batches" />
      <Card>
        <CardContent className="pt-6">
          <table className="data-table">
            <thead><tr><th>Batch ID</th><th>Vendor</th><th>Source</th><th>Images</th><th>Approved</th><th>Rejected</th><th>Completed</th><th>Status</th></tr></thead>
            <tbody>
              {completedBatches.map((b) => (
                <tr key={b.id}>
                  <td className="font-mono text-sm">{b.id}</td>
                  <td>{b.vendorName}</td>
                  <td>{b.sourceName}</td>
                  <td>{b.imageCount}</td>
                  <td className="text-success">{b.approvedCount}</td>
                  <td className="text-destructive">{b.rejectedCount}</td>
                  <td className="text-muted-foreground">{b.qcCompletedAt}</td>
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

export default QCHistoryPage;

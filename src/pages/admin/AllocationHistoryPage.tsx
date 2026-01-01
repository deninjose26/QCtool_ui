import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches } from "@/lib/mockData";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AllocationHistoryPage = () => {
  const { toast } = useToast();

  const allocatedBatches = mockBatches.filter(b => b.qcUserId);

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Generating allocation history report...",
    });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Allocation History" 
        description="View all QC allocation history"
      >
        <Button className="gap-2" onClick={handleExport}>
          <Download className="h-4 w-4" />
          Export Excel
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>QC User</th>
                  <th>Allocation Date</th>
                  <th>Vendor</th>
                  <th>Source</th>
                  <th>Images</th>
                  <th>Approved</th>
                  <th>Rejected</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {allocatedBatches.map((batch) => (
                  <tr key={batch.id}>
                    <td className="font-mono text-sm">{batch.id}</td>
                    <td className="font-medium">{batch.qcUserName}</td>
                    <td className="text-muted-foreground">{batch.uploadedAt}</td>
                    <td>{batch.vendorName}</td>
                    <td>{batch.sourceName}</td>
                    <td>{batch.imageCount}</td>
                    <td className="text-success">{batch.approvedCount}</td>
                    <td className="text-destructive">{batch.rejectedCount}</td>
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

export default AllocationHistoryPage;

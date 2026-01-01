import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches, mockUsers, Batch } from "@/lib/mockData";
import { CheckCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const AllocateQCPage = () => {
  const { toast } = useToast();
  const [batches, setBatches] = useState(mockBatches.filter(b => b.status === 'ready_for_qc'));
  const [selectedQC, setSelectedQC] = useState<Record<string, string>>({});

  const qcUsers = mockUsers.filter(u => u.role === 'qc' && u.status === 'active');

  const handleAllocate = (batchId: string) => {
    const qcUserId = selectedQC[batchId];
    const qcUser = qcUsers.find(u => u.id === qcUserId);
    
    if (!qcUser) return;

    setBatches(batches.filter(b => b.id !== batchId));
    
    toast({
      title: "QC Allocated",
      description: `Batch ${batchId} assigned to ${qcUser.name}`,
    });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Allocate QC" 
        description="Assign batches to QC users for quality verification"
      />

      <Card>
        <CardContent className="pt-6">
          {batches.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
              <p className="text-lg font-medium">All caught up!</p>
              <p className="text-muted-foreground">No batches pending QC allocation.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Batch ID</th>
                    <th>Upload Date</th>
                    <th>Vendor</th>
                    <th>Source</th>
                    <th>Location</th>
                    <th>Record Owner</th>
                    <th>Images</th>
                    <th>Assign QC</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {batches.map((batch) => (
                    <tr key={batch.id}>
                      <td className="font-mono text-sm">{batch.id}</td>
                      <td className="text-muted-foreground">{batch.uploadedAt}</td>
                      <td>{batch.vendorName}</td>
                      <td>{batch.sourceName}</td>
                      <td>{batch.locationName}</td>
                      <td>{batch.recordOwnerName}</td>
                      <td>{batch.imageCount}</td>
                      <td>
                        <Select
                          value={selectedQC[batch.id] || ""}
                          onValueChange={(v) => setSelectedQC({ ...selectedQC, [batch.id]: v })}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select QC User" />
                          </SelectTrigger>
                          <SelectContent>
                            {qcUsers.map(qc => (
                              <SelectItem key={qc.id} value={qc.id}>{qc.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td>
                        <Button
                          size="sm"
                          onClick={() => handleAllocate(batch.id)}
                          disabled={!selectedQC[batch.id]}
                        >
                          Allocate
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AllocateQCPage;

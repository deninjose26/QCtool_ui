import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockBatches } from "@/lib/mockData";
import { Download, Search } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const QCReportsPage = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Generate mock image-level data
  const imageData = mockBatches.flatMap(batch => 
    Array.from({ length: Math.min(batch.approvedCount + batch.rejectedCount, 10) }, (_, i) => ({
      id: `${batch.id}-IMG-${String(i + 1).padStart(4, '0')}`,
      batchId: batch.id,
      vendorName: batch.vendorName,
      sourceName: batch.sourceName,
      bahiName: batch.bahiName,
      status: i < batch.approvedCount ? 'approved' : 'rejected',
      remark: i >= batch.approvedCount ? 'Image quality issue' : null,
      reviewedBy: batch.qcUserName,
      reviewedAt: batch.qcCompletedAt || 'In Progress',
    }))
  );

  const filteredData = imageData.filter(img => {
    const matchesSearch = 
      img.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      img.batchId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      img.vendorName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || img.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Generating QC report...",
    });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="QC Reports" 
        description="Image-level quality control data"
      >
        <Button className="gap-2" onClick={handleExport}>
          <Download className="h-4 w-4" />
          Export Excel
        </Button>
      </PageHeader>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by image ID, batch, or vendor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Report Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Image ID</th>
                  <th>Batch ID</th>
                  <th>Vendor</th>
                  <th>Source</th>
                  <th>Bahi</th>
                  <th>Status</th>
                  <th>Remark</th>
                  <th>Reviewed By</th>
                  <th>Reviewed At</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.slice(0, 50).map((img) => (
                  <tr key={img.id}>
                    <td className="font-mono text-sm">{img.id}</td>
                    <td className="font-mono text-sm">{img.batchId}</td>
                    <td>{img.vendorName}</td>
                    <td>{img.sourceName}</td>
                    <td>{img.bahiName}</td>
                    <td>
                      <span className={`status-badge ${img.status === 'approved' ? 'status-approved' : 'status-rejected'}`}>
                        {img.status}
                      </span>
                    </td>
                    <td className="text-muted-foreground">{img.remark || '-'}</td>
                    <td>{img.reviewedBy || '-'}</td>
                    <td className="text-muted-foreground">{img.reviewedAt}</td>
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

export default QCReportsPage;

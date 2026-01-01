import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockBatches } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Search, Download, Eye } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const VendorHistoryPage = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const vendorBatches = mockBatches.filter(b => b.vendorId === user?.id);

  const filteredBatches = vendorBatches.filter(batch => {
    const matchesSearch = 
      batch.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.bahiName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.recordOwnerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Upload History" 
        description="View all your uploaded batches and their QC status"
      />

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by batch ID, bahi name, or record owner..."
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
                <SelectItem value="uploading">Uploading</SelectItem>
                <SelectItem value="uploaded">Uploaded</SelectItem>
                <SelectItem value="ready_for_qc">Ready for QC</SelectItem>
                <SelectItem value="qc_in_progress">QC In Progress</SelectItem>
                <SelectItem value="qc_completed">QC Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Batches Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Batch ID</th>
                  <th>Date</th>
                  <th>Source</th>
                  <th>Location</th>
                  <th>Record Owner</th>
                  <th>Bahi Name</th>
                  <th>Type</th>
                  <th>Images</th>
                  <th>Approved</th>
                  <th>Rejected</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBatches.map((batch) => (
                  <tr key={batch.id}>
                    <td className="font-mono text-sm">{batch.id}</td>
                    <td className="text-muted-foreground">{batch.createdAt}</td>
                    <td>{batch.sourceName}</td>
                    <td>{batch.locationName}</td>
                    <td>{batch.recordOwnerName}</td>
                    <td className="font-medium">{batch.bahiName}</td>
                    <td>{batch.recordType}</td>
                    <td>{batch.imageCount}</td>
                    <td className="text-success">{batch.approvedCount}</td>
                    <td className="text-destructive">{batch.rejectedCount}</td>
                    <td>
                      <StatusBadge variant={getStatusVariant(batch.status)}>
                        {formatStatus(batch.status)}
                      </StatusBadge>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {batch.status === 'qc_completed' && (
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredBatches.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No batches found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorHistoryPage;

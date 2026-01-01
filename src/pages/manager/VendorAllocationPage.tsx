import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge, getStatusVariant, formatStatus } from "@/components/ui/status-badge";
import { mockVendorAllocations, mockSources, mockLocations, mockRecordOwners, mockUsers, VendorAllocation } from "@/lib/mockData";
import { Plus, Search, Edit, Ban, History } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const VendorAllocationPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [allocations, setAllocations] = useState(mockVendorAllocations);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedSource, setSelectedSource] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedRecordOwner, setSelectedRecordOwner] = useState("");
  const [selectedVendor, setSelectedVendor] = useState("");
  const { toast } = useToast();

  const vendors = mockUsers.filter(u => u.role === 'vendor' && u.status === 'active');
  const filteredLocations = mockLocations.filter(l => l.sourceId === selectedSource);
  const filteredRecordOwners = mockRecordOwners.filter(
    r => r.sourceId === selectedSource && r.locationId === selectedLocation
  );

  const filteredAllocations = allocations.filter(a =>
    a.sourceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.locationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.recordOwnerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateAllocation = () => {
    const source = mockSources.find(s => s.id === selectedSource);
    const location = mockLocations.find(l => l.id === selectedLocation);
    const recordOwner = mockRecordOwners.find(r => r.id === selectedRecordOwner);
    const vendor = vendors.find(v => v.id === selectedVendor);

    if (!source || !location || !recordOwner || !vendor) return;

    const newAllocation: VendorAllocation = {
      id: `va${Date.now()}`,
      sourceId: source.id,
      sourceName: source.name,
      locationId: location.id,
      locationName: location.name,
      recordOwnerId: recordOwner.id,
      recordOwnerName: recordOwner.name,
      vendorId: vendor.id,
      vendorName: vendor.name,
      status: 'active',
      allocatedBy: 'Current Manager',
      allocatedAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setAllocations([newAllocation, ...allocations]);
    setIsCreateOpen(false);
    resetForm();
    
    toast({
      title: "Allocation Created",
      description: `${vendor.name} assigned to ${recordOwner.name}`,
    });
  };

  const handleToggleStatus = (id: string) => {
    setAllocations(allocations.map(a => 
      a.id === id 
        ? { ...a, status: a.status === 'active' ? 'disabled' : 'active', updatedAt: new Date().toISOString().split('T')[0] }
        : a
    ));
    toast({
      title: "Status Updated",
      description: "Allocation status has been changed.",
    });
  };

  const resetForm = () => {
    setSelectedSource("");
    setSelectedLocation("");
    setSelectedRecordOwner("");
    setSelectedVendor("");
  };

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Vendor Allocation" 
        description="Manage vendor assignments to sources, locations, and record owners"
      >
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Allocation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create Vendor Allocation</DialogTitle>
              <DialogDescription>
                Assign a vendor to scan documents for a specific source, location, and record owner.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Source</Label>
                <Select value={selectedSource} onValueChange={(v) => { setSelectedSource(v); setSelectedLocation(""); setSelectedRecordOwner(""); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSources.map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Location</Label>
                <Select value={selectedLocation} onValueChange={(v) => { setSelectedLocation(v); setSelectedRecordOwner(""); }} disabled={!selectedSource}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredLocations.map(l => (
                      <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Record Owner</Label>
                <Select value={selectedRecordOwner} onValueChange={setSelectedRecordOwner} disabled={!selectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select record owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredRecordOwners.map(r => (
                      <SelectItem key={r.id} value={r.id}>{r.name} ({r.type})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Assign Vendor</Label>
                <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateAllocation} disabled={!selectedSource || !selectedLocation || !selectedRecordOwner || !selectedVendor}>
                Create Allocation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by source, location, vendor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Allocations Table */}
      <Card>
        <CardContent className="pt-6">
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
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAllocations.map((allocation) => (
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
                    <td>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => handleToggleStatus(allocation.id)}
                        >
                          <Ban className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <History className="h-4 w-4" />
                        </Button>
                      </div>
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

export default VendorAllocationPage;

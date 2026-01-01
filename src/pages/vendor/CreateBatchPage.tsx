import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockSources, mockLocations, mockRecordOwners, mockVendorAllocations } from "@/lib/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { FolderPlus, AlertCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";

const CreateBatchPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [selectedSource, setSelectedSource] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedRecordOwner, setSelectedRecordOwner] = useState("");
  const [bahiName, setBahiName] = useState("");
  const [recordType, setRecordType] = useState("");
  const [uploadType, setUploadType] = useState("");

  // Get allocations for current vendor
  const vendorAllocations = mockVendorAllocations.filter(
    a => a.vendorId === user?.id && a.status === 'active'
  );

  // Get unique sources from allocations
  const availableSources = [...new Set(vendorAllocations.map(a => a.sourceId))]
    .map(id => mockSources.find(s => s.id === id))
    .filter(Boolean);

  // Get locations based on selected source
  const availableLocations = vendorAllocations
    .filter(a => a.sourceId === selectedSource)
    .map(a => mockLocations.find(l => l.id === a.locationId))
    .filter((l, i, arr) => l && arr.findIndex(x => x?.id === l.id) === i);

  // Get record owners based on selected source and location
  const availableRecordOwners = vendorAllocations
    .filter(a => a.sourceId === selectedSource && a.locationId === selectedLocation)
    .map(a => mockRecordOwners.find(r => r.id === a.recordOwnerId))
    .filter(Boolean);

  const generateBatchId = () => {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `B${year}-${random}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const batchId = generateBatchId();
    
    toast({
      title: "Batch Created",
      description: `Batch ${batchId} has been created. You can now upload files.`,
    });

    navigate('/vendor/upload', { state: { batchId, bahiName } });
  };

  const isFormValid = selectedSource && selectedLocation && selectedRecordOwner && bahiName && recordType && uploadType;

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Create New Batch" 
        description="Select source, location, and record owner to create an upload batch"
      />

      {vendorAllocations.length === 0 ? (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No active allocations found. Please contact the Manager to get assigned to a source and location.
          </AlertDescription>
        </Alert>
      ) : (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderPlus className="h-5 w-5" />
              Batch Details
            </CardTitle>
            <CardDescription>
              All fields are required. You can only select from your assigned allocations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Source */}
              <div className="grid gap-2">
                <Label>Source *</Label>
                <Select 
                  value={selectedSource} 
                  onValueChange={(v) => { 
                    setSelectedSource(v); 
                    setSelectedLocation(""); 
                    setSelectedRecordOwner(""); 
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select source" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableSources.map(s => s && (
                      <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location */}
              <div className="grid gap-2">
                <Label>Location *</Label>
                <Select 
                  value={selectedLocation} 
                  onValueChange={(v) => { 
                    setSelectedLocation(v); 
                    setSelectedRecordOwner(""); 
                  }}
                  disabled={!selectedSource}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableLocations.map(l => l && (
                      <SelectItem key={l.id} value={l.id}>{l.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Record Owner */}
              <div className="grid gap-2">
                <Label>Record Owner *</Label>
                <Select 
                  value={selectedRecordOwner} 
                  onValueChange={setSelectedRecordOwner}
                  disabled={!selectedLocation}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select record owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRecordOwners.map(r => r && (
                      <SelectItem key={r.id} value={r.id}>{r.name} ({r.type})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Bahi Name */}
              <div className="grid gap-2">
                <Label>Bahi Name *</Label>
                <Input
                  value={bahiName}
                  onChange={(e) => setBahiName(e.target.value)}
                  placeholder="e.g., Bahi Volume 45"
                />
              </div>

              {/* Record Type */}
              <div className="grid gap-2">
                <Label>Record Type *</Label>
                <Select value={recordType} onValueChange={setRecordType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select record type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cover">Cover</SelectItem>
                    <SelectItem value="Record">Record</SelectItem>
                    <SelectItem value="Index">Index</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Upload Type */}
              <div className="grid gap-2">
                <Label>Upload Type *</Label>
                <Select value={uploadType} onValueChange={setUploadType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select upload type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Partial">Partial</SelectItem>
                    <SelectItem value="Complete">Complete</SelectItem>
                    <SelectItem value="Re-upload">Re-upload</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* System Generated Info */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-sm text-muted-foreground mb-2">System Generated:</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Batch ID:</span>
                    <span className="ml-2 font-mono">Auto-generated</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Vendor:</span>
                    <span className="ml-2">{user?.name}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date:</span>
                    <span className="ml-2">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={() => navigate('/vendor')}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!isFormValid}>
                  Create Batch & Upload
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CreateBatchPage;

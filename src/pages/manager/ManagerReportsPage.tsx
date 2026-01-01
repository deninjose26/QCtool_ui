import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockBatches } from "@/lib/mockData";
import { Download, FileSpreadsheet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ManagerReportsPage = () => {
  const { toast } = useToast();

  const handleExport = (reportType: string) => {
    toast({
      title: "Export Started",
      description: `Generating ${reportType} report...`,
    });
  };

  const completedBatches = mockBatches.filter(b => b.status === 'qc_completed').length;
  const totalImages = mockBatches.reduce((sum, b) => sum + b.imageCount, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader 
        title="Reports" 
        description="Generate and export system reports"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <FileSpreadsheet className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Upload Summary</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Vendor-wise upload statistics with batch details
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  {totalImages.toLocaleString()} total images across all batches
                </p>
                <Button size="sm" className="gap-2" onClick={() => handleExport('Upload Summary')}>
                  <Download className="h-4 w-4" />
                  Export XLSX
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-success/10">
                <FileSpreadsheet className="h-6 w-6 text-success" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">QC Performance</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Quality control metrics and approval rates
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  {completedBatches} batches completed QC
                </p>
                <Button size="sm" className="gap-2" onClick={() => handleExport('QC Performance')}>
                  <Download className="h-4 w-4" />
                  Export XLSX
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-info/10">
                <FileSpreadsheet className="h-6 w-6 text-info" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Allocation Audit</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Complete allocation history with changes
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  All allocation actions logged
                </p>
                <Button size="sm" className="gap-2" onClick={() => handleExport('Allocation Audit')}>
                  <Download className="h-4 w-4" />
                  Export XLSX
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ManagerReportsPage;

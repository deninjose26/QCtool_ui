import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Check, X, ZoomIn, ZoomOut, RotateCw, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const QCViewerPage = () => {
  const { toast } = useToast();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [remark, setRemark] = useState("");
  const [orientationError, setOrientationError] = useState(false);

  const totalImages = 50;
  const reviewed = 23;

  const handleApprove = () => {
    toast({ title: "Image Approved", description: `Image ${currentIndex + 1} approved` });
    if (currentIndex < totalImages - 1) setCurrentIndex(currentIndex + 1);
  };

  const handleReject = () => {
    if (!remark.trim()) return;
    toast({ title: "Image Rejected", description: `Remark: ${remark}` });
    setIsRejectOpen(false);
    setRemark("");
    setOrientationError(false);
    if (currentIndex < totalImages - 1) setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Image Viewer" description={`Reviewing image ${currentIndex + 1} of ${totalImages} • ${reviewed} reviewed`} />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setZoom(Math.max(50, zoom - 25))}><ZoomOut className="h-4 w-4" /></Button>
                <span className="text-sm w-16 text-center">{zoom}%</span>
                <Button variant="outline" size="icon" onClick={() => setZoom(Math.min(200, zoom + 25))}><ZoomIn className="h-4 w-4" /></Button>
                <Button variant="outline" size="icon" onClick={() => setRotation((rotation + 90) % 360)}><RotateCw className="h-4 w-4" /></Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0}><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-sm">{currentIndex + 1} / {totalImages}</span>
                <Button variant="outline" size="icon" onClick={() => setCurrentIndex(Math.min(totalImages - 1, currentIndex + 1))} disabled={currentIndex === totalImages - 1}><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="bg-muted rounded-lg h-[500px] flex items-center justify-center overflow-hidden">
              <div style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)`, transition: 'transform 0.2s' }} className="text-muted-foreground">
                [Image Preview Placeholder]
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <Button className="w-full gap-2" onClick={handleApprove}><Check className="h-4 w-4" />Approve</Button>
            <Button variant="destructive" className="w-full gap-2" onClick={() => setIsRejectOpen(true)}><X className="h-4 w-4" />Reject</Button>
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">File: IMG_{String(currentIndex + 1).padStart(4, '0')}.jpg</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isRejectOpen} onOpenChange={setIsRejectOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Reject Image</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Remark (Required)</Label><Textarea value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Enter rejection reason..." /></div>
            <div className="flex items-center gap-2"><Checkbox checked={orientationError} onCheckedChange={(c) => setOrientationError(!!c)} /><Label>Orientation Error</Label></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setIsRejectOpen(false)}>Cancel</Button><Button variant="destructive" onClick={handleReject} disabled={!remark.trim()}>Confirm Reject</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QCViewerPage;

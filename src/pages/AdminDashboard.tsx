import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, TrendingUp, ArrowLeft } from "lucide-react";
import { getSubmissions, updateSubmissionStatus, type ConsultationSubmission } from "@/components/ContactSection";
import logo from "@/assets/logo.png";
import { useNavigate } from "react-router-dom";

const statusColors: Record<string, "success" | "warning" | "secondary"> = {
  new: "success",
  contacted: "warning",
  closed: "secondary",
};

const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState<ConsultationSubmission[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setSubmissions(getSubmissions());
  }, []);

  const handleStatusChange = (id: string, status: ConsultationSubmission["status"]) => {
    updateSubmissionStatus(id, status);
    setSubmissions(getSubmissions());
  };

  const stats = {
    total: submissions.length,
    newCount: submissions.filter((s) => s.status === "new").length,
    contacted: submissions.filter((s) => s.status === "contacted").length,
    closed: submissions.filter((s) => s.status === "closed").length,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-secondary text-secondary-foreground px-6 py-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")} className="text-secondary-foreground hover:bg-secondary-foreground/10">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Solarbean Energies" className="h-7 w-auto" />
          <h1 className="text-xl font-display font-bold">Solarbean Energies Admin</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Leads", value: stats.total, icon: Users },
            { label: "New", value: stats.newCount, icon: TrendingUp },
            { label: "Contacted", value: stats.contacted, icon: Users },
            { label: "Closed", value: stats.closed, icon: TrendingUp },
          ].map((s) => (
            <Card key={s.label} className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                    <p className="text-3xl font-display font-bold text-foreground">{s.value}</p>
                  </div>
                  <s.icon className="h-8 w-8 text-primary/30" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Table */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-display">Consultation Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            {submissions.length === 0 ? (
              <p className="text-center text-muted-foreground py-12">No submissions yet. They will appear here when visitors fill out the consultation form.</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Solution</TableHead>
                      <TableHead>Grid</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {submissions.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell className="font-medium">{sub.name}</TableCell>
                        <TableCell>
                          <div className="text-sm">{sub.email}</div>
                          <div className="text-xs text-muted-foreground">{sub.phone}</div>
                        </TableCell>
                        <TableCell className="capitalize">{sub.solutionType || "—"}</TableCell>
                        <TableCell className="capitalize">{sub.gridType || "—"}</TableCell>
                        <TableCell>
                          <Badge variant={statusColors[sub.status]} className="capitalize">
                            {sub.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(sub.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Select value={sub.status} onValueChange={(v) => handleStatusChange(sub.id, v as ConsultationSubmission["status"])}>
                            <SelectTrigger className="w-28">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="contacted">Contacted</SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

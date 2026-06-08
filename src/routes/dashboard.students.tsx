import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/dashboard/Topbar";
import { students, type Student } from "@/data/mockData";
import { useMemo, useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Search, Shield, Pencil, Trash2, Upload, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/students")({ component: StudentsPage });

const PAGE = 8;

function StudentsPage() {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Student | null>(null);
  const [profile, setProfile] = useState<Student | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    department: "",
    email: "",
    password: "student123" // Default password for registered students
  });

  const filtered = useMemo(() => students.filter((s) =>
    [s.name, s.rollNo, s.email, s.department].some((v) => v.toLowerCase().includes(q.toLowerCase()))
  ), [q]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const slice = filtered.slice((page - 1) * PAGE, page * PAGE);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!formData.name || !formData.rollNo || !formData.email || (!selected && !selectedFile)) {
      toast.error("Please fill all fields and upload a face photo");
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("studentId", formData.rollNo);
      data.append("className", formData.department);
      if (selectedFile) {
        data.append("faceImage", selectedFile);
      }

      const response = await fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: {
          // Note: In a real app, you'd add the Authorization header here
          // "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: data
      });

      if (response.ok) {
        toast.success(selected ? "Student updated" : "Student registered successfully!");
        setOpen(false);
        setImagePreview(null);
        setSelectedFile(null);
        setFormData({ name: "", rollNo: "", department: "", email: "", password: "student123" });
      } else {
        const err = await response.json();
        toast.error(err.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      toast.error("Network error connecting to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Topbar title="Student Management" subtitle={`${students.length} enrolled · ${students.filter(s => s.blockchainVerified).length} blockchain-verified`} />
      <div className="p-6">
        <div className="glass rounded-2xl p-5">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative max-w-sm w-full">
              <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search students…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} className="pl-9" />
            </div>
            <Button onClick={() => { 
              setSelected(null); 
              setImagePreview(null); 
              setFormData({ name: "", rollNo: "", department: "", email: "", password: "student123" });
              setOpen(true); 
            }} className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20">
              <Plus className="size-4 mr-1.5" /> Register student
            </Button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-muted-foreground border-b border-border/60">
                  <th className="py-3 pr-4">Student</th>
                  <th className="py-3 pr-4">Roll No</th>
                  <th className="py-3 pr-4">Dept</th>
                  <th className="py-3 pr-4">Attendance</th>
                  <th className="py-3 pr-4">Behavior</th>
                  <th className="py-3 pr-4">Verified</th>
                  <th className="py-3 pr-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((s) => (
                  <tr key={s.id} className="border-b border-border/40 hover:bg-secondary/30 cursor-pointer" onClick={() => setProfile(s)}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <img src={s.avatar} className="size-8 rounded-full bg-muted object-cover border border-border/50" alt="" />
                        <div>
                          <div className="font-medium">{s.name}</div>
                          <div className="text-[11px] text-muted-foreground">{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs">{s.rollNo}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{s.department}</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${s.attendance}%` }} />
                        </div>
                        <span className="text-xs">{s.attendance}%</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px]",
                        s.behaviorScore > 85 ? "bg-success/15 text-success" :
                        s.behaviorScore > 70 ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive")}>
                        {s.behaviorScore}/100
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      {s.blockchainVerified
                        ? <span className="inline-flex items-center gap-1 text-success text-xs"><Shield className="size-3" /> on-chain</span>
                        : <span className="text-xs text-muted-foreground">pending</span>}
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <Button size="icon" variant="ghost" onClick={(e) => { e.stopPropagation(); setSelected(s); setOpen(true); }}><Pencil className="size-3.5" /></Button>
                      <Button size="icon" variant="ghost" onClick={(e) => { e.stopPropagation(); toast.success(`${s.name} removed`); }}><Trash2 className="size-3.5" /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <div>{filtered.length} students registered</div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
              <span className="font-mono">{page} / {pages}</span>
              <Button variant="outline" size="sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Register/Edit dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="glass max-w-md">
          <DialogHeader>
            <DialogTitle>{selected ? "Edit Student Record" : "Register New Student"}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Face Image Upload Section */}
            <div className="flex flex-col items-center gap-4">
              <div 
                className="size-32 rounded-2xl bg-secondary/50 border-2 border-dashed border-border flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-primary/50 transition-colors group relative"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} className="size-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Upload className="size-6 text-white" />
                    </div>
                  </>
                ) : (
                  <>
                    <User className="size-10 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-[10px] text-muted-foreground mt-2">Upload Face Photo</span>
                  </>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                className="hidden" 
                accept="image/*"
              />
              <p className="text-[10px] text-muted-foreground text-center">
                Requirement: Clear front-facing photo for AI recognition.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label>Full Name</Label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="John Doe" 
                  className="mt-1.5" 
                />
              </div>
              <div>
                <Label>Roll Number</Label>
                <Input 
                  value={formData.rollNo} 
                  onChange={(e) => setFormData({...formData, rollNo: e.target.value})} 
                  placeholder="2024-CS-01" 
                  className="mt-1.5" 
                />
              </div>
              <div>
                <Label>Department</Label>
                <Input 
                  value={formData.department} 
                  onChange={(e) => setFormData({...formData, department: e.target.value})} 
                  placeholder="Computer Science" 
                  className="mt-1.5" 
                />
              </div>
              <div className="col-span-2">
                <Label>Email Address</Label>
                <Input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  placeholder="john.doe@university.edu" 
                  className="mt-1.5" 
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button 
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground" 
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Registering..." : (selected ? "Update Record" : "Register Student")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Profile dialog */}
      <Dialog open={!!profile} onOpenChange={(o) => !o && setProfile(null)}>
        <DialogContent className="glass max-w-2xl">
          {profile && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  <img src={profile.avatar} className="size-12 rounded-full" alt="" />
                  <div>
                    <div>{profile.name}</div>
                    <div className="text-xs text-muted-foreground font-normal">{profile.rollNo} · {profile.department} · {profile.year} year</div>
                  </div>
                </DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-3 gap-3 mt-2">
                <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Attendance</div><div className="text-2xl font-bold mt-1">{profile.attendance}%</div></div>
                <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Behavior</div><div className="text-2xl font-bold mt-1">{profile.behaviorScore}</div></div>
                <div className="glass rounded-xl p-4"><div className="text-xs text-muted-foreground">Status</div><div className={cn("text-2xl font-bold mt-1", profile.blockchainVerified ? "text-success" : "text-muted-foreground")}>{profile.blockchainVerified ? "Verified" : "Pending"}</div></div>
              </div>
              <div className="mt-4">
                <div className="text-sm font-semibold mb-2">Recent attendance history</div>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="flex justify-between text-xs glass rounded-lg p-2.5">
                      <span className="font-mono">2025-05-{20 - i}</span>
                      <span className="text-muted-foreground">CS-301</span>
                      <span className="text-success">Present</span>
                      <span className="font-mono text-primary truncate max-w-[120px]">0x{Math.random().toString(16).slice(2,10)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

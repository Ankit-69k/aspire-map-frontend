"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Plus, X } from "lucide-react";
import { Badge } from "../ui/badge";

function ProfileCreation({
  studentId,
  setHasProfile,
}: {
  studentId: string | null;
  setHasProfile: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [formData, setFormData] = useState({
    education: [] as string[],
    skills: [] as string[],
    projects: [] as string[],
    experience: [] as string[],
    certifications: [] as string[],
    hobbies: [] as string[],
    linkedInUrl: "",
  });

  const [loading, setLoading] = useState(false);

  // temporary inputs
  const [newEducation, setNewEducation] = useState("");
  const [newSkill, setNewSkill] = useState("");
  const [newProject, setNewProject] = useState("");
  const [newExperience, setNewExperience] = useState("");
  const [newHobby, setNewHobby] = useState("");
  const [newCertification, setNewCertification] = useState("");

  const handleResumeUpload = async (file: File) => {
    if (!studentId) {
      toast.error("Student ID is missing. Please log in again.");
      return;
    }

    try {
      setLoading(true);
      const formDataUpload = new FormData();
      formDataUpload.append("file", file);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/llm/resumeUpload`, {
        method: "POST",
        body: formDataUpload,
      });

      if (response.ok) {
        const extractedData = await response.json();
        console.log("Extracted Data:", extractedData);

        const content = extractedData.data.content; // <-- your main payload

        setFormData({
          education: (content.education || []).map((edu: any) => `${edu.degree}, ${edu.institution} (${edu.year})`),
          skills: [
            ...(content.skills?.programming || []),
            ...(content.skills?.frameworks || []),
            ...(content.skills?.databases || []),
            ...(content.skills?.technical || []),
            ...(content.skills?.tools || []),
            ...(content.skills?.soft || []),
          ],
          experience: (content.experience || []).map((exp: any) => `${exp.title}, ${exp.company} (${exp.duration})`),
          projects: (content.projects || []).map((proj: any) => `${proj.name}: ${proj.description}`),
          certifications: content.certifications || [],
          hobbies: content.interests || [],
          linkedInUrl: content.personalInfo?.linkedIn || "",
        });

        toast.success("Resume parsed and form updated!");
      } else {
        throw new Error("Failed to upload resume");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const createProfile = async () => {
    if (!studentId) {
      toast.warning("Student ID is required");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId,
          ...formData,
        }),
      });

      if (response.ok) {
        const newProfile = await response.json();
        console.log("Profile created:", newProfile);

        toast.success("Profile created successfully!");
        setHasProfile(true);
      } else {
        throw new Error("Failed to create profile");
      }
    } catch (err) {
      toast.error("Failed to create profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const addToArray = (field: keyof typeof formData, value: string, setter: (value: string) => void) => {
    if (value.trim()) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...(prev[field] as string[]), value.trim()],
      }));
      setter("");
    }
  };

  const removeFromArray = (field: keyof typeof formData, index: number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Create Your Profile
          </h1>
          <p className="text-muted-foreground text-lg">
            Upload your resume or fill out the form to get started
          </p>
        </div>

        <Card className="border-2 shadow-lg">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl">Profile Information</CardTitle>
            <CardDescription className="text-base">
              Upload your resume for automatic extraction or fill out the form manually
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 w-full">
            {/* Resume Upload */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Upload Resume (Optional)</Label>
              <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 hover:border-primary/50 transition-colors bg-primary/5">
                <Input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleResumeUpload(file);
                  }}
                  className="cursor-pointer"
                />
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Supported formats: PDF, DOC, DOCX
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or fill manually</span>
              </div>
            </div>

            {/* Manual Form */}
            <div className="space-y-6">
              {/* Education */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Education</Label>
                <div className="flex gap-2">
                  <Input
                    value={newEducation}
                    onChange={(e) => setNewEducation(e.target.value)}
                    placeholder="Bachelor of Technology, University Name (Year)"
                    onKeyDown={(e) => e.key === "Enter" && addToArray("education", newEducation, setNewEducation)}
                    className="flex-1"
                  />
                  <Button 
                    type="button" 
                    onClick={() => addToArray("education", newEducation, setNewEducation)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {/* Show education directly from formData */}
                <div className="flex flex-col gap-2">
                  {formData.education.map((edu, index) => (
                    <div key={index} className="flex items-center gap-2 group">
                      <Input
                        value={edu}
                        onChange={(e) =>
                          setFormData((prev) => {
                            const updated = [...prev.education];
                            updated[index] = e.target.value;
                            return { ...prev, education: updated };
                          })
                        }
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromArray("education", index)}
                        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Technical Skills</Label>
                <div className="flex gap-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill"
                    onKeyDown={(e) => e.key === "Enter" && addToArray("skills", newSkill, setNewSkill)}
                    className="flex-1"
                  />
                  <Button 
                    type="button" 
                    onClick={() => addToArray("skills", newSkill, setNewSkill)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1 px-3 py-1.5 text-sm">
                      {skill}
                      <X 
                        className="h-3 w-3 cursor-pointer hover:text-destructive transition-colors" 
                        onClick={() => removeFromArray("skills", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Projects</Label>
                <div className="flex gap-2">
                  <Input
                    value={newProject}
                    onChange={(e) => setNewProject(e.target.value)}
                    placeholder="Project description"
                    onKeyDown={(e) => e.key === "Enter" && addToArray("projects", newProject, setNewProject)}
                    className="flex-1"
                  />
                  <Button 
                    type="button" 
                    onClick={() => addToArray("projects", newProject, setNewProject)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.projects.map((project, index) => (
                    <div key={index} className="flex items-center justify-between bg-secondary/50 p-3 rounded-lg group hover:bg-secondary/70 transition-colors">
                      <span className="text-sm flex-1">{project}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromArray("projects", index)}
                        className="shrink-0 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Internships/Experience</Label>
                <div className="flex gap-2">
                  <Input
                    value={newExperience}
                    onChange={(e) => setNewExperience(e.target.value)}
                    placeholder="Position, Company (Duration)"
                    onKeyDown={(e) => e.key === "Enter" && addToArray("experience", newExperience, setNewExperience)}
                    className="flex-1"
                  />
                  <Button 
                    type="button" 
                    onClick={() => addToArray("experience", newExperience, setNewExperience)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.experience.map((exp, index) => (
                    <div key={index} className="flex items-center justify-between bg-secondary/50 p-3 rounded-lg group hover:bg-secondary/70 transition-colors">
                      <span className="text-sm flex-1">{exp}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromArray("experience", index)}
                        className="shrink-0 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Certifications</Label>
                <div className="flex gap-2">
                  <Input
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    placeholder="Certification name"
                    onKeyDown={(e) =>
                      e.key === "Enter" && addToArray("certifications", newCertification, setNewCertification)
                    }
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    onClick={() => addToArray("certifications", newCertification, setNewCertification)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.certifications.map((cert, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1 px-3 py-1.5 text-sm">
                      {cert}
                      <X 
                        className="h-3 w-3 cursor-pointer hover:text-destructive transition-colors" 
                        onClick={() => removeFromArray("certifications", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Hobbies */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Hobbies</Label>
                <div className="flex gap-2">
                  <Input
                    value={newHobby}
                    onChange={(e) => setNewHobby(e.target.value)}
                    placeholder="Add a hobby"
                    onKeyDown={(e) => e.key === "Enter" && addToArray("hobbies", newHobby, setNewHobby)}
                    className="flex-1"
                  />
                  <Button 
                    type="button" 
                    onClick={() => addToArray("hobbies", newHobby, setNewHobby)}
                    size="icon"
                    className="shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.hobbies.map((hobby, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1 px-3 py-1.5 text-sm">
                      {hobby}
                      <X 
                        className="h-3 w-3 cursor-pointer hover:text-destructive transition-colors" 
                        onClick={() => removeFromArray("hobbies", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="space-y-3">
                <Label htmlFor="linkedin" className="text-base font-semibold">LinkedIn URL</Label>
                <Input
                  id="linkedin"
                  value={formData.linkedInUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      linkedInUrl: e.target.value,
                    }))
                  }
                  placeholder="https://www.linkedin.com/in/username"
                />
              </div>
            </div>

            {/* Submit */}
            <Button 
              onClick={createProfile} 
              className="w-full h-12 text-base font-semibold" 
              disabled={loading || !studentId}
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Creating Profile...
                </>
              ) : (
                "Create Profile"
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ProfileCreation;

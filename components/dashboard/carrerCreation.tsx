"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "../ui/badge";

interface CareerRecommendation {
  title: string;
  description: string;
  industry: string;
  emerging: boolean;
}

function CarrerCreation({
  studentId,
  onCareerSelected, // callback to notify parent dashboard
}: {
  studentId: string | null;
  onCareerSelected: () => void;
}) {
  const [careerRecommendations, setCareerRecommendations] = useState<CareerRecommendation[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch career recommendations
  const fetchCareerRecommendations = async () => {
    if (!studentId) return;

    try {
      setLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/llm/careerRecommendations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Career recommendations:", data); 
        const recommendations =
          data.data.recommendations?.map((rec: any) => ({
            title: rec.job_title,
            description: rec.job_description,
            industry: rec.industry_outlook,
            emerging: rec.emerging || false,
          })) || [];

        setCareerRecommendations(recommendations);
      } else {
        throw new Error("Failed to fetch career recommendations");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load career recommendations");
    } finally {
      setLoading(false);
    }
  };

  // Select a career
  const selectCareer = async (career: CareerRecommendation) => {
    if (!studentId) return;
    console.log("Selected career:", career);
    try {
      setLoading(true);
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/career/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          careerData: career,
        }),
      });

      if (response.ok) {
        setSelectedCareer(career);
        toast.success(`Career selected: ${career.title}`);
        onCareerSelected(); 
      } else {
        throw new Error("Failed to save career");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to select career");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareerRecommendations();
  }, []);

  if (loading && careerRecommendations.length === 0) {
    return <p>Loading career recommendations...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Choose Your Career Path
          </h1>
          <p className="text-muted-foreground text-lg">
            Based on your profile, here are personalized career recommendations
          </p>
        </div>

        {/* Career Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {careerRecommendations.map((career, index) => (
            <Card
              key={index}
              className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 group relative overflow-hidden ${
                selectedCareer?.title === career.title 
                  ? "ring-2 ring-primary shadow-lg scale-105" 
                  : "hover:border-primary/50"
              }`}
              onClick={() => selectCareer(career)}
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <CardContent className="p-6 relative space-y-4">
                {/* Header with Badge */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                      {career.title}
                    </h3>
                    {selectedCareer?.title === career.title && (
                      <CheckCircle className="h-6 w-6 text-primary animate-in zoom-in" />
                    )}
                  </div>
                  
                  {career.emerging && (
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                      🚀 Emerging Field
                    </Badge>
                  )}
                  {index === 0 && !selectedCareer && (
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                      ⭐ Top Match
                    </Badge>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {career.description}
                </p>

                {/* Industry Outlook */}
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    Industry Outlook
                  </p>
                  <p className="text-sm font-medium">{career.industry}</p>
                </div>

                {/* Selection Indicator */}
                {selectedCareer?.title === career.title && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-600" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Loading State */}
        {loading && careerRecommendations.length > 0 && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="font-medium">Saving your selection...</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default CarrerCreation;

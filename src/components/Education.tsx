import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { GraduationCap } from "lucide-react";

export function Education() {
  const education = [
    {
      school: "University of Texas at Arlington",
      degree: "Bachelor of Science in Computer Science",
      location: "Arlington, TX",
      period: "Aug. 2024 – Dec. 2026"
    },
    {
      school: "Dallas College",
      degree: "Associates of Science in Computer Science",
      location: "Dallas, TX",
      period: "Aug. 2022 – July 2024"
    }
  ];

  const coursework = [
    "Data Structures and Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "Artificial Intelligence",
    "Fundamentals of Computer Vision",
    "Databases",
    "Fundamentals of Software Engineering"
  ];

  return (
    <section id="education" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-center">Education</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {education.map((edu, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex gap-3">
                  <GraduationCap className="size-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <CardTitle>{edu.school}</CardTitle>
                    <CardDescription className="mt-2">
                      {edu.degree}
                    </CardDescription>
                    <div className="mt-2 text-sm text-muted-foreground">
                      {edu.location} • {edu.period}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Relevant Coursework</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  {course}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

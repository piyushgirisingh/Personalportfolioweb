import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function Experience() {
  const experiences = [
    {
      title: "Undergraduate Researcher",
      organization: "OURC8@DFW",
      location: "Arlington, TX",
      period: "Feb. 2025 – Mar. 2025",
      highlights: [
        "Researched the robustness of text summarization models by applying adversarial attacks and analyzing their impact using Hugging Face and ROUGE scores.",
        "Explored AI model evaluation techniques to assess reliability and performance.",
        "Recommended improvements to prompt templates after observing a 10-15% drop in ROUGE recall on adversarial samples."
      ]
    },
    {
      title: "Data Analytics Intern",
      organization: "City of Irving",
      location: "Irving, TX",
      period: "Sep. 2023 – Dec. 2023",
      highlights: [
        "Contributed 4 key solutions including smart parking sensors, interactive kiosks and footfall analytics using IoT to enhance visitor experience.",
        "Proposed 8 key solutions including smart parking sensors, interactive kiosks and footfall analytics using IoT to enhance visitor experience.",
        "Collaborated with a 4-member team; used Trello and agile methods to reduce restroom downtime by 15-20% based on benchmarks from similar city installations using occupancy sensors and Power BI."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-center">Experience</h2>
        
        <div className="grid gap-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <CardTitle>{exp.title}</CardTitle>
                    <CardDescription className="text-base mt-1">
                      {exp.organization} • {exp.location}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="self-start">
                    {exp.period}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

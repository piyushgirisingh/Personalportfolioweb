import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Java", "C/C++", "Python", "HTML/CSS", "JavaScript", "SQL"]
    },
    {
      category: "Frameworks",
      skills: ["React.js", "Node.js", "Flask", "JUnit", "WordPress", "Material-UI", "FastAPI", "Streamlit"]
    },
    {
      category: "Developer Tools",
      skills: ["Git", "Docker", "TravisCI", "Google Cloud Platform", "Power BI", "AWS", "Vercel", "PyCharm"]
    },
    {
      category: "Libraries",
      skills: ["NumPy", "Matplotlib", "pandas", "TensorFlow", "Hugging Face", "scikit-learn"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-12 text-center">Technical Skills</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 rounded-md text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h3 className="text-xl mb-4 text-center">Product Management Interests</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "User Research",
              "Product Strategy",
              "Data-Driven Decision Making",
              "Agile Methodologies",
              "Cross-functional Collaboration",
              "AI/ML Product Development"
            ].map((interest, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white rounded-lg shadow-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { skillCategories } from "../data/skills";
export function Skills() {
  return (
    <section id="skills" className="bg-white py-20 px-8 md:px-24">
      <div className="max-w-5xl mx-auto">
        {skillCategories.map((category, index) => (
          <div
            key={category.title}
            className={index < skillCategories.length - 1 ? "mb-16" : undefined}
          >
            <h3 className="text-2xl mb-8 tracking-wide" data-reveal="heading">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skill.name}
                  className="skill-item flex flex-col items-center"
                  data-reveal="up"
                  data-reveal-delay={(skillIndex % 4) * 65}
                >
                  <div className="skill-logo w-20 h-20 mb-4 flex items-center justify-center">
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 tracking-wide">
                    {skill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

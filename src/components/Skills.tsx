const skills = [
  { name: "Weight Training & Form", icon: "fa-solid fa-dumbbell" },
  { name: "Training Program Design", icon: "fa-solid fa-clipboard-list" },
  { name: "Progress Check-ins", icon: "fa-solid fa-chart-line" },
  { name: "Nutrition Guidance", icon: "fa-solid fa-apple-whole" },
  { name: "Classical Guitar Performance", icon: "fa-solid fa-guitar" },
  { name: "Guitar Instruction", icon: "fa-solid fa-graduation-cap" },
];

export default function Skills() {
  return (
    <section id="skills" className="main mb-12">
      <header className="mb-6 text-center">
        <h2 className="text-4xl font-bold text-white">Skills</h2>
        <p className="text-gray-300 mt-2">Coaching, training, and music</p>
      </header>

      <div className="flex flex-wrap justify-center gap-8">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-3 w-36 text-center"
          >
            <span className="flex items-center justify-center w-20 h-20 rounded-full bg-yellow-400/20 drop-shadow-lg">
              <i className={`${skill.icon} text-yellow-400 text-4xl`}></i>
            </span>
            <p className="text-gray-200 font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

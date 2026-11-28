const skills = [
  "Weight Training & Form",
  "Training Program Design",
  "Progress Check-ins",
  "Nutrition Guidance",
  "Classical Guitar Performance",
  "Guitar Instruction",
];

export default function Skills() {
  return (
    <section id="skills" className="main mb-12">
      <header className="mb-6 text-center">
        <h2 className="text-4xl font-bold text-white">Skills</h2>
        <p className="text-gray-300 mt-2">Coaching, training, and music</p>
      </header>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-white/10 rounded-full px-5 py-2 text-gray-200 text-lg font-semibold shadow-md hover:bg-white/20 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

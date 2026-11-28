import Image from "next/image";

export default function About() {
  return (
    <section id="intro" className="main mb-12">
      <div className="max-w-2xl mx-auto text-gray-300 leading-relaxed">
        <header className="mb-6">
          <h2 className="text-4xl font-bold text-white">About Me</h2>
        </header>

        <p className="mb-4">
          I&apos;m a NASM Certified Personal Trainer based in Austin, Texas,
          and a competitive natural bodybuilder. I earned my NASM CPT
          certification in November 2026, the same month I placed 5th in
          the Novice class for Men&apos;s Physique at the NPC Texas State
          Naturals, after a full prep with a coach.
        </p>

        <p className="mb-4">
          Before training, I spent years as a classical guitarist. I hold a
          Bachelor&apos;s from the Eastman School of Music and a
          Master&apos;s from the San Francisco Conservatory of Music, and
          I&apos;ve won prizes in several guitar competitions. I still
          teach guitar one-on-one and perform.
        </p>

        <p className="mb-4">
          Teaching is the thread through both. I taught music one-on-one
          for seven years, which is where the habit of breaking things
          down, watching the details, and changing the plan when a student
          stalls comes from. I bring the same approach to coaching in the
          gym.
        </p>

        <p>
          I came to training from software engineering, where I built web
          applications for startups and enterprise clients. I still build
          websites on the side, mostly for luthiers and guitarists.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
        <figure className="w-full sm:w-72">
          <Image
            src="/stage-texas-state-naturals.jpg"
            alt="Sungmin Lee on stage at the NPC Texas State Naturals"
            width={400}
            height={600}
            className="rounded-xl shadow-lg object-cover w-full"
            priority
          />
          <figcaption className="text-center text-sm text-white/60 mt-2">
            NPC Texas State Naturals, November 2026 — 5th place, Men&apos;s
            Physique Novice
          </figcaption>
        </figure>
        <figure className="w-full sm:w-72">
          <Image
            src="/about.png"
            alt="Sungmin Lee performing classical guitar"
            width={400}
            height={500}
            className="rounded-xl shadow-lg object-cover w-full"
          />
          <figcaption className="text-center text-sm text-white/60 mt-2">
            Classical guitar performance
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

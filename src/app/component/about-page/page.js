import React from "react";
import Image from "next/image"; // ✅ import Image from next/image

function AboutPage() {
  return (
    <>
      <section
        id="about"
        className="pt-20 min-h-screen bg-gray-900 text-gray-300 px-6 py-12 lg:px-16"
      >
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* Left section */}
          <div className="flex flex-col items-center lg:items-start lg:w-1/3 space-y-8 max-w-xs lg:max-w-none mx-auto lg:mx-0">
            {/* ✅ Replaced <img> with <Image /> */}
            <Image
              src="/bg-image.jpg"
              alt="Profile"
              width={160} // w-40 = 160px
              height={160} // h-40 = 160px
              className="w-40 h-40 rounded-full object-cover shadow-md border-4 border-white"
              style={{ borderColor: "rgb(255,189,57)" }}
              priority // 🚀 optimize for faster load
            />

            <div className="space-y-3 text-gray-300 text-sm md:text-base text-center lg:text-left">
              <p>
                <strong style={{ color: "rgb(255,189,57)" }}>Job Role:</strong>{" "}
                Frontend Developer
              </p>
              <p>
                <strong style={{ color: "rgb(255,189,57)" }}>Experience:</strong>{" "}
                Fresher
              </p>
              <p>
                <strong style={{ color: "rgb(255,189,57)" }}>Address:</strong>{" "}
                Haryana, India
              </p>
            </div>

            <div className="w-full">
              <h2
                className="text-lg md:text-xl font-semibold mb-4 text-center lg:text-left"
                style={{ color: "rgb(255,189,57)" }}
              >
                Skills
              </h2>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {[
                  "HTML",
                  "CSS",
                  "JavaScript",
                  "Material UI",
                  "Tailwind CSS",
                  "React",
                  "Redux",
                  "Next.js",
                  "MongoDB",
                  "Prisma",
                  "Git",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full font-medium shadow-sm cursor-pointer transition"
                    style={{
                      backgroundColor: "rgba(255,189,87,0.15)",
                      color: "rgb(255,189,57)",
                    }}
                    title={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="lg:w-2/3">
            <h1
              className="text-3xl md:text-4xl font-bold mb-6 text-center lg:text-left"
              style={{ color: "rgb(255,189,57)" }}
            >
              About Me
            </h1>
            <p className="leading-relaxed text-base md:text-lg mb-8 text-gray-300 max-w-none md:max-w-full text-center lg:text-left">
              I&apos;m a passionate frontend developer with a keen interest in
              building modern web applications using React and Next.js. Skilled
              in JavaScript, CSS frameworks like Tailwind CSS, and UI libraries
              such as Material UI. Continuously learning and improving my skills
              in Redux for state management and MongoDB for backend data
              handling.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                className="p-6 rounded-lg shadow-md border"
                style={{
                  backgroundColor: "rgba(255,189,57,0.1)",
                  borderColor: "rgba(255,189,57,0.3)",
                  color: "rgb(255,189,57)",
                }}
              >
                <h3 className="text-xl font-semibold mb-4">Professional</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>
                    <strong>Job Role:</strong> Frontend Developer
                  </li>
                  <li>
                    <strong>Experience:</strong> Fresher
                  </li>
                  <li>
                    <strong>Domain:</strong> Information Technology
                  </li>
                  <li>
                    <strong>Other Skills:</strong> Version Control, Vercel,
                    Problem Solving
                  </li>
                </ul>
              </div>
              <div
                className="p-6 rounded-lg shadow-md border"
                style={{
                  backgroundColor: "rgba(255,189,57,0.1)",
                  borderColor: "rgba(255,189,57,0.3)",
                  color: "rgb(255,189,57)",
                }}
              >
                <h3 className="text-xl font-semibold mb-4">Education</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>
                    <strong>Degree:</strong> Bachelor of Computer Applications
                  </li>
                  <li>
                    <strong>Profile:</strong> Frontend Development
                  </li>
                  <li>
                    <strong>Languages:</strong> English, Hindi
                  </li>
                  <li>
                    <strong>Interests:</strong> Traveling, Technology
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;

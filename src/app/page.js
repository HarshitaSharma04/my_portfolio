import AboutPage from "./component/about-page/page";
import Contact from "./component/contact-page/page";
import Projects from "./component/project-page/page";
import ResumePage from "./component/resume-page/page";
import Image from "next/image"; // ✅ import Image

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="p-5 flex items-center justify-center min-h-screen">
        <div className="mx-4 my-16 px-6 py-8 flex flex-col md:flex-row gap-10 rounded-lg shadow-lg max-w-6xl w-full">
          {/* Left text block */}
          <div className="flex flex-col gap-6 md:gap-10 flex-1 justify-center text-center md:text-left">
            <div className="font-semibold text-sm tracking-widest uppercase text-gray-700">
              <h2>Hello!</h2>
            </div>
            <div className="font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight text-gray-900">
              {/* ✅ single quote fixed with &apos; */}
              <h1>I&apos;m Harshita Sharma</h1>
            </div>
            <div className="text-2xl sm:text-3xl font-normal text-gray-800">
              <h3>A Frontend Developer</h3>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4 sm:gap-6">
              <a
                href="https://www.linkedin.com/in/harshita-sharma-a623ba28a/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-center"
              >
                LinkedIn
              </a>

              <a
                href="#projects"
                className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition text-center"
              >
                View My Work
              </a>
            </div>
          </div>

          {/* Right image block */}
          <div className="flex justify-center items-center flex-1">
            {/* ✅ Replaced <img> with <Image /> */}
            <Image
              src="/bg-image.jpg"
              alt="profile-image"
              width={320}
              height={320}
              className="w-80 h-80 rounded-full object-cover shadow-md border-4 border-white"
              priority
            />
          </div>
        </div>
      </div>

      {/* Sections */}
      <AboutPage />
      <ResumePage />
      <Projects />
      <Contact />
    </div>
  );
}

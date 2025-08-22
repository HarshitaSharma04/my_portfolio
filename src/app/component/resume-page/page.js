import React from "react";

function ResumePage() {
  return (
    <section id="resume" className="pt-25 min-h-screen bg-gray-900 p-10 text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-20">
        {/* Education Section */}
        <div className="md:w-1/2 relative">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-[rgb(255,189,57)] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-900"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l6.16-3.422a12.083 12.083 0 01.34 3.422c0 4.418-2.94 8-6.5 8s-6.5-3.582-6.5-8a12.083 12.083 0 01.34-3.422L12 14z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-wide text-[rgb(255,189,57)] uppercase">
              Education
            </h2>
          </div>

          {/* Vertical line */}
          <div className="absolute left-4 top-20 bottom-0 w-1 bg-gray-700"></div>

          <div className="space-y-12 pl-12 relative">
            {/* Each timeline item */}
            {[ 
              {
                title: "BCA - Kurukshetra University",
                duration: "2022 - 2025",
                desc: "CGPA - 9.4",
              },
              {
                title: "Senior Secondary Education - Navyug Senior Secondary School",
                duration: "HBSE - 2021 - 2022",
                desc: "94%",
              },
              {
                title: "Secondary Education - Navyug Senior Secondary School",
                duration: "HBSE - 2019 - 2020",
                desc: "85%",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                {/* Dot */}
                <span className="absolute left-[-26px] top-2 w-5 h-5 bg-[rgb(255,189,57)] rounded-full border-4 border-gray-900"></span>

                {/* Content box */}
                <div className="bg-gray-800 p-6 rounded shadow-lg">
                  <h3 className="font-semibold text-lg text-white">{item.title}</h3>
                  <p className="text-sm text-gray-300 mb-2">{item.duration}</p>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div className="md:w-1/2 relative">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-[rgb(255,189,57)] p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-900"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 7v6h4" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10v6h12v-6" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 7v-2a2 2 0 012-2h8a2 2 0 012 2v2" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-wide text-[rgb(255,189,57)] uppercase">
              Experience
            </h2>
          </div>

          {/* Vertical line */}
          <div className="absolute left-4 top-20 bottom-0 w-1 bg-gray-700"></div>

          <div className="space-y-12 pl-12 relative">
            {[ 
              {
                title: "MERN Stack Web Developer Intern - Artzen Technologies,Chandigarh, India",
                duration: "March 2025 - Present",
              },
              {
                title: "Frontend Development - Hartrone, Kurukshetra, India",
                duration: "July 2024 - August 2024 (1 month)",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                {/* Dot */}
                <span className="absolute left-[-26px] top-2 w-5 h-5 bg-[rgb(255,189,57)] rounded-full border-4 border-gray-900"></span>

                {/* Content box */}
                <div className="bg-gray-800 p-6 rounded shadow-lg">
                  <h3 className="font-semibold text-lg text-white">{item.title}</h3>
                  <p className="text-sm text-gray-300 mb-2">{item.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumePage;

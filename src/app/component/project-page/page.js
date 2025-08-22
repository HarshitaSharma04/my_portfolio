import React from "react";

function Projects() {
  return (
    <section
      id="projects"
      className="pt-24 min-h-screen px-6 py-10 md:px-10 bg-gray-900 text-white"
    >
      <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
        My Projects
      </h1>

      {/* Quiz App */}
      <div className="mb-16 p-6 bg-gray-800 rounded-lg shadow-lg max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {/* Image Placeholder */}
          <div className="w-full md:w-1/3 h-48 md:h-48 bg-gray-700 flex items-center justify-center rounded">
            <p className="text-xl">📚 Quiz App Image</p>
          </div>

          {/* Content */}
          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold mb-2">Quiz App</h2>
            <p className="mb-2 font-medium text-yellow-400">
              Tech: JavaScript, HTML, CSS
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              A simple quiz application built with JavaScript, HTML, and CSS.
              Features include a question-answer format, score calculation, and
              ability to restart the quiz for multiple attempts. The app tracks
              your score and displays a summary at the end.
            </p>
          </div>
        </div>
      </div>

      {/* Blog App */}
      <div className="mb-16 p-6 bg-gray-800 rounded-lg shadow-lg max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <div className="w-full md:w-1/3 h-48 md:h-48 bg-gray-700 flex items-center justify-center rounded">
            <p className="text-xl">📝 Blog App Image</p>
          </div>

          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold mb-2">Blog App</h2>
            <p className="mb-2 font-medium text-yellow-400">
              Tech: Next.js, MongoDB, Prisma, Material UI, Supabase
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              A full-featured blog application built with Next.js and MongoDB
              using Prisma ORM. It includes authentication with signup and
              login, allowing logged-in users to create, read, update, and
              delete their own articles. Middleware is used to protect dashboard
              and CRUD routes, preventing unauthorized access.
            </p>
          </div>
        </div>
      </div>

      {/* E-commerce App */}
      {/* <div className="mb-16 p-6 bg-gray-800 rounded-lg shadow-lg max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <div className="w-full md:w-1/3 h-48 md:h-48 bg-gray-700 flex items-center justify-center rounded">
            <p className="text-xl">🛒 E-commerce App Image</p>
          </div>

          <div className="md:w-2/3">
            <h2 className="text-2xl font-semibold mb-2">
              E-commerce App (In Progress)
            </h2>
            <p className="mb-2 font-medium text-yellow-400">
              Tech: Next.js, MongoDB, Middleware, Material UI
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              Currently developing an e-commerce platform with separate admin and
              consumer sections. The project uses Next.js with middleware for
              route protection, MongoDB for data management, and Material UI for
              styling and UI components. The admin panel will handle product and
              order management while consumers can browse and purchase products.
            </p>
          </div>
        </div>
      </div> */}
    </section>
  );
}

export default Projects;

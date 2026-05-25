import { Folder } from "lucide-react";

export default function Sidebar({
  dashboardData,
  toggleSection,
}) {

  const handleNavigation = (section) => {

    // Open Section
    toggleSection(section);

    // Scroll To Section
    const element =
      document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside className="w-72 min-h-screen border-r border-white/10 bg-[#0f172a]/80 backdrop-blur-2xl p-6 hidden md:block sticky top-0">

      {/* Heading */}
      <div className="mb-12">

        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Quick Navigation
        </p>
      </div>

      {/* Navigation */}
      <div className="space-y-4">

        {Object.keys(dashboardData).map(
          (section) => (

            <button
              key={section}
              onClick={() =>
                handleNavigation(section)
              }
              className="group w-full text-left px-5 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
            >

              <div className="flex items-center justify-between">

                <span className="text-white text-lg font-semibold tracking-wide">
                  {section}
                </span>

                <span className="text-cyan-400 group-hover:translate-x-1 transition">
                  →
                </span>
              </div>
            </button>
          )
        )}
      </div>
    </aside>
  );
}
export default function DashboardCard({
  title,
  isOpen,
  onClick,
  links,
}) {
  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.01]">

      {/* Header */}
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-8 py-6 hover:bg-white/5 transition-all duration-300"
      >
        <div className="flex items-center gap-4">
          {/* Glow Dot */}
          <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]"></div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-white tracking-wide">
            {title}
          </h2>
        </div>

        {/* Toggle Icon */}
        <span className="text-4xl text-cyan-400 font-light">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {/* Links */}
      {isOpen && (
        <div className="px-8 pb-8">
          <div className="grid gap-5">
            {links.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl px-6 py-5 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
              >
                {/* Link Name */}
                <span className="text-lg text-gray-200 font-medium group-hover:text-cyan-300">
                  {item.name}
                </span>

                {/* Arrow */}
                <span className="text-2xl text-cyan-400 group-hover:translate-x-2 transition-all duration-300">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
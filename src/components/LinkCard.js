import {
  Trash2,
  Pencil,
  Star,
  Copy,
  ExternalLink,
} from "lucide-react";

export default function LinkCard({
  item,
  section,
  deleteLink,
  startEdit,
  toggleFavorite,
  copyLink,
}) {
  return (
    <div className="p-6 rounded-3xl bg-white/10 border border-white/10 backdrop-blur-lg flex flex-col md:flex-row justify-between gap-5">

      <div>

        <div className="flex items-center gap-3 mb-2">

          <span className="text-3xl">
            {item.icon}
          </span>

          <h3 className="text-2xl font-bold text-white">
            {item.name}
          </h3>

          {item.favorite && (
            <Star
              size={9}
              fill="yellow"
              color="yellow"
            />
          )}
        </div>

        <p className="text-gray-400">
          {item.notes}
        </p>

        <a
          href={item.link}
          target="_blank"
          className="text-cyan-400 mt-2 inline-block"
        >
          {item.link}
        </a>
      </div>

      <div className="flex flex-wrap gap-3 items-start">

        <a
          href={item.link}
          target="_blank"
          className="p-3 rounded-xl bg-cyan-500 hover:scale-105 transition"
        >
          <ExternalLink size={10} />
        </a>

        <button
          onClick={() => copyLink(item.link)}
          className="p-3 rounded-xl bg-blue-500 hover:scale-105 transition"
        >
          <Copy size={10} />
        </button>

        <button
          onClick={() => startEdit(section, item)}
          className="p-3 rounded-xl bg-yellow-500 hover:scale-105 transition"
        >
          <Pencil size={10} />
        </button>

        <button
          onClick={() =>
            toggleFavorite(section, item.id)
          }
          className="p-3 rounded-xl bg-pink-500 hover:scale-105 transition"
        >
          <Star size={10} />
        </button>

        <button
          onClick={() =>
            deleteLink(section, item.id)
          }
          className="p-3 rounded-xl bg-red-500 hover:scale-105 transition"
        >
          <Trash2 size={10} />
        </button>
      </div>
    </div>
  );
}
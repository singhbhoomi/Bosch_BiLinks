import { Plus } from "lucide-react";

export default function AddLinkForm({
  formData,
  handleChange,
  addLink,
  editData,
  updateLink,
}) {
  return (
    <div className="relative overflow-hidden rounded-[30px] border border-cyan-500/20 bg-[#0f172a]/80 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10 p-8 mb-10">

      {/* Glow Effects */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* Heading */}
      <div className="relative z-10 mb-8">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {editData ? "Edit Link" : "Add New Link"}
        </h2>

        <p className="text-gray-400 mt-2">
          Manage your dashboard links easily
        </p>
      </div>

      {/* Form */}
      <div className="relative z-10 grid md:grid-cols-2 gap-6">

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-300">
            Category
          </label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white focus:border-cyan-400 transition"
          >
            <option
              value="LOP1"
              className="bg-black"
            >
              LOP1
            </option>

            <option
              value="LOP2"
              className="bg-black"
            >
              LOP2
            </option>

            <option
              value="LOM"
              className="bg-black"
            >
              LOM
            </option>
          </select>
        </div>

        {/* Link Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-300">
            Link Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter link name"
            value={formData.name}
            onChange={handleChange}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-purple-400 transition"
          />
        </div>

        {/* URL */}
        <div className="md:col-span-2 flex flex-col gap-2">
          <label className="text-sm text-gray-300">
            URL
          </label>

          <input
            type="text"
            name="link"
            placeholder="https://example.com"
            value={formData.link}
            onChange={handleChange}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 focus:border-cyan-400 transition"
          />
        </div>

        {/* Notes */}
        <div className="md:col-span-2 flex flex-col gap-2">
          <label className="text-sm text-gray-300">
            Notes
          </label>

          <textarea
            name="notes"
            placeholder="Write some notes..."
            value={formData.notes}
            onChange={handleChange}
            rows={5}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 outline-none text-white placeholder:text-gray-500 resize-none focus:border-purple-400 transition"
          />
        </div>

        {/* Button */}
        <button
          onClick={() => {
            if (editData) {
              updateLink();
            } else {
              addLink();
            }
          }}
          className="md:col-span-2 mt-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 p-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 text-white"
        >
          <Plus size={22} />

          {editData
            ? "Update Dashboard Link"
            : "Add Dashboard Link"}
        </button>
      </div>
    </div>
  );
}
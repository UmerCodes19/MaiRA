export default function SettingsTray() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-bold">Settings</h2>
      <div>
        <label className="block text-sm">Name</label>
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded-lg"
        />
      </div>
      <div>
        <label className="block text-sm">Voice</label>
        <select className="w-full p-2 border rounded-lg">
          <option>MaiRA Default</option>
          <option>Soft Female</option>
          <option>Energetic Female</option>
        </select>
      </div>
      <div>
        <label className="block text-sm">Storage Usage</label>
        <div className="w-full bg-gray-300 h-3 rounded-full">
          <div
            className="bg-blue-500 h-3 rounded-full"
            style={{ width: "40%" }}
          ></div>
        </div>
        <small>40% used</small>
      </div>
    </div>
  );
}

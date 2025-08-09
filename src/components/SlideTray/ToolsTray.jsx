export default function ToolsTray() {
  const tools = [
    { name: "Summarize Text", description: "Condense text into short form." },
    { name: "Riddle Me That", description: "Get fun riddles and puzzles." },
    { name: "Image Generator", description: "Generate AI-powered images." },
  ];

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-bold">Tools</h2>
      {tools.map((tool, idx) => (
        <div
          key={idx}
          className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200"
        >
          <h3 className="font-semibold">{tool.name}</h3>
          <p className="text-sm text-gray-600">{tool.description}</p>
        </div>
      ))}
    </div>
  );
}

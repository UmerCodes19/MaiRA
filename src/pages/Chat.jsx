export default function Chat({ openSettings, openTools }) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-900 bg-opacity-80">
        <button 
          onClick={openSettings}
          className="p-2 rounded-full hover:bg-gray-700 md:hidden"
        >
          {/* Menu icon */}
        </button>
        <h1 className="text-xl font-semibold">MaiRA</h1>
        <button 
          onClick={openTools}
          className="p-2 rounded-full hover:bg-gray-700 md:hidden"
        >
          {/* Tools icon */}
        </button>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Messages */}
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            className="flex-1 bg-gray-800 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-highlight"
            placeholder="Type a message..."
          />
          <button className="p-2 rounded-full bg-highlight hover:bg-opacity-80">
            {/* Send icon */}
          </button>
        </div>
      </div>
    </div>
  );
}
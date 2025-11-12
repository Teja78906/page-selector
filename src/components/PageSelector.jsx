import { useState } from "react";

export default function PageSelector() {
  const pageList = ["Page 1", "Page 2", "Page 3", "Page 4"];

  const [selected, setSelected] = useState({
    all: false,
    pages: pageList.map(() => false),
  });

  const toggleAll = () => {
    const newValue = !selected.all;
    setSelected({
      all: newValue,
      pages: pageList.map(() => newValue),
    });
  };

  const togglePage = (index) => {
    const updatedPages = [...selected.pages];
    updatedPages[index] = !updatedPages[index];
    const allChecked = updatedPages.every(Boolean);

    setSelected({
      all: allChecked,
      pages: updatedPages,
    });
  };

  const handleDone = () => {
    console.log("Selected pages:", selected);
    alert("✅ Selection Saved!");
  };

  return (
    <div className="w-[350px] bg-white p-4 rounded-xl shadow-md border border-gray-200">
      <div className="flex justify-between items-center py-2 border-b border-gray-200">
        <span className="text-gray-800 font-medium">All pages</span>
        <input
          type="checkbox"
          checked={selected.all}
          onChange={toggleAll}
          className="w-5 h-5 accent-blue-600 cursor-pointer"
        />
      </div>
      {/* loop through the pages and display each with respective status */}
      {pageList.map((page, index) => (
        <div
          key={page}
          className="flex justify-between items-center py-2 border-b border-gray-100"
        >
          <span className="text-gray-700">{page}</span>
          <input
            type="checkbox"
            checked={selected.pages[index]}
            onChange={() => togglePage(index)}
            className="w-5 h-5 accent-blue-600 cursor-pointer"
          />
        </div>
      ))}

      <button
        className="mt-4 w-full bg-yellow-400 hover:bg-yellow-500 transition font-medium py-2 rounded-lg"
        onClick={handleDone}
      >
        Done
      </button>
    </div>
  );
}

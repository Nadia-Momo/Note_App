import React, { useState } from 'react';

export default function NotesApp() {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);

  const addNote = () => {
    if (!title.trim() || !note.trim()) return;
    setNotes([...notes, { id: Date.now(), title, note }]);
    setTitle('');
    setNote('');
  };

  const gradientStyle = {
    background: 'linear-gradient(90deg, #e55d87, #5fc3e4)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const gradientBorderStyle = {
    border: '3px solid',
    borderImageSlice: 1,
    borderWidth: '3px',
    borderImageSource: 'linear-gradient(90deg, #e55d87, #5fc3e4)',
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6">

      <div className="w-full max-w-xl bg-white p-6 shadow-lg rounded-2xl mt-8">
        <h2 className="text-xl font-semibold mb-4" style={gradientStyle}>Create a New Note</h2>

        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-lg mb-3 transition-all duration-300"
          style={{ border: 'none' }}
          onFocus={(e) => Object.assign(e.target.style, gradientBorderStyle)}
          onBlur={(e) => (e.target.style.border = 'none')}
          onMouseEnter={(e) => Object.assign(e.target.style, gradientBorderStyle)}
          onMouseLeave={(e) => (e.target.style.border = 'none')}
        />

        <textarea
          placeholder="Write your note here..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full p-3 rounded-lg h-28 transition-all duration-300"
          style={{ border: 'none' }}
          onFocus={(e) => Object.assign(e.target.style, gradientBorderStyle)}
          onBlur={(e) => (e.target.style.border = 'none')}
          onMouseEnter={(e) => Object.assign(e.target.style, gradientBorderStyle)}
          onMouseLeave={(e) => (e.target.style.border = 'none')}
        />

        <button
          onClick={addNote}
          className="mt-4 w-full text-white py-2 rounded-lg shadow-md text-lg font-medium transition-all duration-300"
          style={{
            background: 'linear-gradient(to right, #e55d87, #5fc3e4)',
          }}
        >
          + Add Note
        </button>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-6 w-full max-w-5xl">
        {notes.map((item) => (
          <div
            key={item.id}
            className="bg-pink-100 p-5 shadow-md rounded-2xl border border-pink-200 hover:shadow-xl transition hover:-translate-y-1"
          >
            <h3 className="font-semibold text-lg text-pink-700">{item.title}</h3>
            <p className="text-gray-700 text-sm mt-2">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

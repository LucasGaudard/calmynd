const days = [
  "😊", "😊", "😐", "😢", "😊", "😡", "😊",
  "😊", "😐", "😐", "😊", "😊", "😢", "😊",
  "😊", "😊", "😡", "😐", "😊", "😊", "😊",
]

function EmotionalCalendar() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mt-6">
      <h2 className="text-xl font-semibold mb-6">
        Emotional History
      </h2>

      <div className="grid grid-cols-7 gap-4">
        {days.map((mood, index) => (
          <div
            key={index}
            className="bg-zinc-950 border border-zinc-800 rounded-xl h-16 flex items-center justify-center text-2xl hover:border-violet-500 transition"
          >
            {mood}
          </div>
        ))}
      </div>
    </div>
  )
}

export default EmotionalCalendar
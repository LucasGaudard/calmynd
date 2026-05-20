import AppLayout from "@/components/layout/AppLayout"

function MoodTracker() {
  return (
    <AppLayout>
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">
          Mood Tracker
        </h1>

        <p className="text-zinc-400 mb-8">
          Track your emotional state today.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <form className="flex flex-col gap-6">

            <div>
              <label className="block text-sm mb-2 text-zinc-400">
                How are you feeling today?
              </label>

              <select className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white">
                <option>😊 Happy</option>
                <option>😐 Neutral</option>
                <option>😢 Sad</option>
                <option>😡 Angry</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2 text-zinc-400">
                Anxiety Level
              </label>

              <input
                type="range"
                min="1"
                max="10"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 text-zinc-400">
                Notes
              </label>

              <textarea
                rows="5"
                placeholder="Write about your day..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white resize-none"
              />
            </div>

            <button
              className="bg-violet-600 hover:bg-violet-700 transition rounded-xl p-4 font-semibold"
            >
              Save Mood
            </button>

          </form>
        </div>
      </div>
    </AppLayout>
  )
}

export default MoodTracker
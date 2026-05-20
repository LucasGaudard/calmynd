import AppLayout from "@/components/layout/AppLayout"
import EmotionalCalendar from "@/components/dashboard/EmotionalCalendar"
import MoodCard from "@/components/dashboard/MoodCard"
import EmotionChart from "@/components/dashboard/EmotionChart"
import LoadingSpinner from "@/components/ui/LoadingSpinner"


function Dashboard() {
  return (
    <AppLayout>
      <h1 className="text-4xl font-bold mb-8">
          Emotional Dashboard
        </h1>
          <LoadingSpinner />

        <div className="grid grid-cols-3 gap-6">
          <MoodCard
            title="Mood Today"
            value="😊 Happy"
            subtitle="Your mood is improving"
          />

          <MoodCard
            title="Anxiety Level"
            value="3/10"
            subtitle="Lower than yesterday"
          />

          <MoodCard
            title="Sleep Hours"
            value="8h"
            subtitle="Healthy sleep"
          />
        </div>

      <EmotionChart />
      <EmotionalCalendar />
    
      
    </AppLayout>
  )
}

export default Dashboard
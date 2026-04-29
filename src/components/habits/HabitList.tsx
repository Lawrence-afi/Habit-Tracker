import { Session } from "@/types/auth";
import HabitCard from "./HabitCard";

export default function HabitList({ habits }: Session[]) {
  if (habits) {
    return <div>no habits yet</div>;
  }

  return (
    <>
          <div>{habits.map((habit) :  => {

                  <HabitCard category="" frequency="" progressText=""  completed="" title="" icon="" onDelete={} onEdit={} onToggle={}/>
          
          })}</div>
    </>
  );
}

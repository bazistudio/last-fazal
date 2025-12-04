import Cards from "./components/cards";
import DashboardChart from "./components/charts";

export default function Page() {
  return (
    <div className="p-6">
      <Cards />
      <DashboardChart />
    </div>
  );
}

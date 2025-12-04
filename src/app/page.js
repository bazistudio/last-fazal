import Cards from "./components/Cards";
import DashboardChart from "./components/Charts";

export default function Page() {
  return (
    <div className="p-6">
      <Cards />
      <DashboardChart />
    </div>
  );
}

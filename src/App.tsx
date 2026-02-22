import { GuideRenderer } from "./components/GuideRenderer";
import { guidePage } from "./data";

export const App = () => {
  return (
    <div className="app">
      <GuideRenderer page={guidePage} />
    </div>
  );
};

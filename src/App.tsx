import { Sidebar, AppRouter } from "./imports";

const App = () => {
  return (
    <div className="flex">
      <Sidebar />
      <AppRouter />
    </div>
  );
};

export default App;
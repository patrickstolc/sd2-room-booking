import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { ModeBadge } from "./components/ModeBadge";
import { useTitle } from "./hooks/useTitle";
import "./App.css";

const App = () => {
  const { title } = useTitle();

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 data-testid="app-title">{title}</h1>
      <ModeBadge />
      <div className="card">
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
};

export default App;

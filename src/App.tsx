import { useEffect, useState } from "react";
import GeneratorPage from "./pages/GeneratorPage";
import ProposalPage from "./pages/ProposalPage";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const urlName = params.get("name");

    if (urlName) {
      setName(urlName);
    }

    setTimeout(() => {
      setLoading(false);
    }, 2500);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!name) {
    return <GeneratorPage />;
  }

  return <ProposalPage name={name} />;
}

export default App;
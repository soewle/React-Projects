import Tabs from "./tabs";
import "./tabs.css";

function RandomComponent() {
  return <h1>Conteúdo</h1>;
}

export default function TabTest() {
  const tabs = [
    {
      label: "Aba 1",
      content: <div>Conteúdo da Aba 1</div>,
    },
    {
      label: "Aba 2",
      content: <div>Conteúdo da Aba 2</div>,
    },
    {
      label: "Aba 3",
      content: <RandomComponent />,
    },
  ];

  function handleChange(currentTabIndex: number) {
    console.log(currentTabIndex);
  }

  return <Tabs tabsContent={tabs} onChange={handleChange} />;
}

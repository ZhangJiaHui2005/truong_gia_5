/* @refresh reload */
import { render } from "solid-js/web";
import App from "./App.tsx";
import { Toaster } from "./components/ui/toast.tsx";

const root = document.getElementById("root");

render(() => {
  return (
    <>
      <App />
      <Toaster />
    </>
  );
}, root!);

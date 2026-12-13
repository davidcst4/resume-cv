import { Proficiency } from "./components/sections/proficiency";
import { Header } from "./components/sections/header";
import { Resume } from "./components/sections/resume";
import { Experience } from "./components/sections/experience";
import { Education } from "./components/sections/education";

export function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen max-w-3xl mx-auto p-8 gap-3">
        <div className="flex flex-col gap-3 items-center mx-auto flex-1 w-full">
          <Header />
          <Resume />
          <Proficiency />
          <Experience />
          <Education />
        </div>
      </div>
    </>
  );
}

import { ThemeToggle } from "@/shared/ui/theme-toggle";

import { MyComponent } from "./my-component";

const Home = () => {
  return (
    <div className="bg-background text-foreground relative flex min-h-dvh flex-col items-center justify-center p-6">
      <div className="absolute end-4 top-4">
        <ThemeToggle />
      </div>
      <MyComponent />
    </div>
  );
};

export default Home;

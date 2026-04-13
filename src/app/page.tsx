import { MyComponent } from "./my-component";

const Home = () => {
  return (
    <div className="bg-background text-foreground flex min-h-dvh flex-col items-center justify-center p-6">
      <MyComponent />
    </div>
  );
};

export default Home;

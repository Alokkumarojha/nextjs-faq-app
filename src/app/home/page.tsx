import { Button } from "@/components/ui/button";

function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen space-y-6">
      <h1 className="text-5xl font-bold text-center">Home Page</h1>

      <Button variant="home">shadcn button</Button>
    </div>
  );
}

export default Page;

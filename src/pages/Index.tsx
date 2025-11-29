// This is a template for the welcome page, you must rewrite this file to your own homepage
export default function WelcomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <div className="max-w-md space-y-8 duration-700 animate-in fade-in slide-in-from-bottom-8">
        <h1 className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-5xl font-bold text-transparent">
          Welcome to TrainingMug
        </h1>

        <p className="text-lg text-muted-foreground delay-300 duration-700 animate-in fade-in">
          Let's build something amazing
        </p>
      </div>
    </div>
  );
}

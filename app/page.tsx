import { Button } from "@/components/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-back-50 font-sans dark:bg-black">
      <div className="p-10 space-y-8">
        <div className="text-2xl font-medium text-amber-700">Button Variants</div>
        <div className="space-x-4">
          <Button>Default</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>

        {/* Sizes */}
        <div className="space-x-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default Size</Button>
          <Button size="lg">Large</Button>
        </div>

        {/* Icon Size */}
        <div className="space-x-4 px-2">
          <Button size="icon">🔥</Button>
          <Button variant="outline" size="icon">⭐</Button>
        </div>

        {/* Disabled */}
        <div className="space-x-4">
          <Button disabled>Disabled</Button>
          <Button variant="destructive" disabled>
            Disabled Delete
          </Button>
        </div>

        {/* Custom Class Override */}
        <div className="space-x-4 ml-2">
          <Button className="bg-green-600 hover:bg-green-700">
            Custom Green
          </Button>
      </div>
      </div>
    </div>
  );
}

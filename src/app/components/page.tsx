import { Sparkles } from "lucide-react";

import { CardSection } from "@/components/card-section";
import { PageShell } from "@/components/page-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

const buttons = ["default", "secondary", "outline", "ghost", "destructive"] as const;

export default function ComponentsPage() {
  return (
    <PageShell>
      <section className="container pb-12 pt-6 md:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-wide text-primary">UI Kit</p>
            <h1 className="text-3xl font-semibold">Reusable components</h1>
            <p className="text-muted-foreground">
              Tailwind + shadcn-style primitives ready for rapid prototyping.
            </p>
          </div>
          <Badge className="bg-primary/15 text-primary">
            <Sparkles className="mr-2 h-4 w-4" />
            Crafted for demos
          </Badge>
        </div>
      </section>

      <section className="container grid gap-6 pb-16">
        <Tabs defaultValue="buttons" className="w-full">
          <TabsList className="bg-muted/60">
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="inputs">Inputs</TabsTrigger>
            <TabsTrigger value="skeletons">Skeletons</TabsTrigger>
          </TabsList>
          <TabsContent value="buttons">
            <div className="flex flex-wrap gap-3">
              {buttons.map((variant) => (
                <Button key={variant} variant={variant === "default" ? undefined : variant}>
                  {variant.charAt(0).toUpperCase() + variant.slice(1)}
                </Button>
              ))}
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" variant="outline">
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="cards">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Card headline</CardTitle>
                  <CardDescription>Subtle description for muted content.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Cards include consistent padding, radius, and borders. Pair them with badges and
                  buttons for quick UI patterns.
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-primary/10 to-indigo-500/10">
                <CardHeader>
                  <CardTitle>Gradient card</CardTitle>
                  <CardDescription>Good for hero stats.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-semibold">42,000</div>
                  <p className="text-sm text-muted-foreground">Sample metric · frontend only</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="inputs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm font-medium">Text input</p>
                <Input placeholder="your.email@domain.xyz" />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Toggle</p>
                <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/40 px-4 py-3">
                  <Switch defaultChecked />
                  <span className="text-sm text-muted-foreground">Enable experimental UI</span>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="skeletons">
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-[80%]" />
              <Skeleton className="h-10 w-[60%]" />
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </PageShell>
  );
}

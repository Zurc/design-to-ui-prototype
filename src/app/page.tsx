import { Button } from "@/components/ui/button";
import { ACTIVE_PARTNER, PARTNER_INFO } from "@/config/theme";

export default function Home() {
  const currentPartner = PARTNER_INFO[ACTIVE_PARTNER];
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24">
      <div className="max-w-4xl w-full space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            Figma → Tailwind → shadcn Prototype
          </h1>
          <p className="text-lg text-foreground/70">
            Design token sync workflow demonstration
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-primary"></span>
            Currently using: <strong>{currentPartner.name}</strong> theme ({currentPartner.theme})
          </div>
        </div>

        {/* Button Showcase */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Button Variants</h2>
            <p className="text-foreground/70 mb-6">
              These components use design tokens from Figma, transformed via Style Dictionary
            </p>

            <div className="space-y-6">
              {/* Default Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground/60">Primary Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button size="sm">Small Primary</Button>
                  <Button>Default Primary</Button>
                  <Button size="lg">Large Primary</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>

              {/* Secondary Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground/60">Secondary Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="secondary" size="sm">Small Secondary</Button>
                  <Button variant="secondary">Default Secondary</Button>
                  <Button variant="secondary" size="lg">Large Secondary</Button>
                  <Button variant="secondary" disabled>Disabled</Button>
                </div>
              </div>

              {/* Outline Variant */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-foreground/60">Outline Buttons</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="outline" size="sm">Small Outline</Button>
                  <Button variant="outline">Default Outline</Button>
                  <Button variant="outline" size="lg">Large Outline</Button>
                  <Button variant="outline" disabled>Disabled</Button>
                </div>
              </div>
            </div>
          </div>

          {/* Color Reference */}
          <div className="border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold">Design Tokens in Action</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="w-full h-16 rounded-md bg-primary"></div>
                <p className="text-sm font-medium">Primary</p>
                <p className="text-xs text-foreground/60">{currentPartner.primary} ({currentPartner.name})</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 rounded-md bg-secondary"></div>
                <p className="text-sm font-medium">Secondary</p>
                <p className="text-xs text-foreground/60">{currentPartner.secondary} ({currentPartner.name})</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 rounded-md bg-accent border border-border"></div>
                <p className="text-sm font-medium">Accent</p>
                <p className="text-xs text-foreground/60">{currentPartner.accent} ({currentPartner.name})</p>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-accent/50 border border-border rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">🧪 Test the Workflow</h3>

            <div className="space-y-3">
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground/90">Quick Switch (Automated)</h4>
                <div className="space-y-1 text-sm text-foreground/80">
                  <p>Run in your terminal:</p>
                  <code className="block px-3 py-2 bg-background rounded text-xs font-mono">
                    npm run theme:partnerA  # Switch to Blue
                  </code>
                  <code className="block px-3 py-2 bg-background rounded text-xs font-mono">
                    npm run theme:partnerB  # Switch to Green
                  </code>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground/90">Modify Token Values</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-foreground/80">
                  <li>Edit <code className="px-2 py-1 bg-background rounded text-xs">src/tokens/tokens.json</code></li>
                  <li>Run <code className="px-2 py-1 bg-background rounded text-xs">npm run sync:tokens</code></li>
                  <li>Run <code className="px-2 py-1 bg-background rounded text-xs">npm run dev:clean</code></li>
                  <li>See your changes reflected instantly!</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

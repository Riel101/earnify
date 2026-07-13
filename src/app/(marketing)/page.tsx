import Link from "next/link";
import { ArrowRight, Award, DollarSign, Users, Shield, Zap, TrendingUp } from "lucide-react";

const features = [
  { icon: DollarSign, title: "Earn Real Money", description: "Complete tasks and earn real cash that you can withdraw anytime." },
  { icon: Zap, title: "Quick Tasks", description: "Most tasks take just a few minutes to complete." },
  { icon: Users, title: "Referral Bonuses", description: "Earn 10% of your referrals' earnings forever." },
  { icon: Shield, title: "Secure & Reliable", description: "Your earnings are safe with our secure platform." },
  { icon: Award, title: "Daily Rewards", description: "Claim daily bonuses and build your streak." },
  { icon: TrendingUp, title: "Multiple Ways to Earn", description: "Surveys, app installs, videos, and more." },
];

const steps = [
  { num: "1", title: "Create Account", description: "Sign up for free in under a minute." },
  { num: "2", title: "Complete Tasks", description: "Choose from hundreds of available tasks." },
  { num: "3", title: "Earn Rewards", description: "Watch your balance grow with every task." },
  { num: "4", title: "Withdraw Cash", description: "Cash out your earnings directly to your bank." },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Earn Money by{" "}
              <span className="text-primary">Completing Tasks</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Join thousands of users earning real cash through surveys, app installs, sign-ups, and more. Start earning today!
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Start Earning <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tasks"
                className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium hover:bg-accent"
              >
                Browse Tasks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: "Active Users", value: "10,000+" },
              { label: "Tasks Completed", value: "500,000+" },
              { label: "Total Paid Out", value: "₦50M+" },
              { label: "Daily Earnings", value: "₦500K+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Why Choose E-Wealth?</h2>
            <p className="mt-4 text-muted-foreground">We make earning money online simple and rewarding</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-xl border p-6 transition-colors hover:border-primary/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y bg-muted/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="mt-4 text-muted-foreground">Get started in just four simple steps</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.num} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {step.num}
                </div>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Ready to Start Earning?</h2>
          <p className="mt-4 text-muted-foreground">
            Join E-Wealth today and start earning real money from home. No experience required.
          </p>
          <div className="mt-8">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Create Free Account <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">© 2024 E-Wealth. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">About</Link>
              <Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground">FAQ</Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

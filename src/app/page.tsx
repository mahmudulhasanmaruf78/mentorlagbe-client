import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TuitionCard, TuitionItem } from "@/components/TuitionCard";

async function getFeaturedTuitions(): Promise<TuitionItem[]> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const res = await fetch(`${apiUrl}/api/tuitions/featured`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.tuitions || [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedTuitions();

  return (
    <div>
      {/* 1. Hero / Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-slate-50 py-20 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Smart Tuition & Mentorship Platform
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Find Your Ideal Tutor or Mentorship Batch Today
            </h1>
            <p className="max-w-xl text-lg text-slate-600 dark:text-slate-300">
              Connect with verified subject specialists for Online or Offline
              tuitions tailored to your class level, schedule, and monthly
              budget.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/tuitions">
                <Button size="lg">
                  <Search className="h-4 w-4" />
                  Browse Tuitions
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="lg" variant="outline">
                  Become a Tutor
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"
              alt="Students and mentor collaborating"
              className="w-full rounded-2xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* 2. Dynamic Featured Tuitions Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Tuition Batches
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Explore the latest admin-approved tuitions across top subjects.
            </p>
          </div>
          <Link href="/tuitions">
            <Button variant="outline">
              View All Tuitions
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <TuitionCard key={t._id} tuition={t} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center text-slate-500">
            Start the backend server and run <code className="font-mono">npm run seed</code> in{" "}
            <code className="font-mono">server/</code> to display featured tuitions here.
          </Card>
        )}
      </section>

      {/* 3. Pricing / Subscription Section */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Simple Pro Plans with Stripe
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Start for free or unlock unlimited features as a Pro Student or
              Pro Tutor.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col justify-between p-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Pro Student Plan — $10</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Ideal for learners looking for priority mentorship access.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Unlimited tuition bookmarks (Free: 5)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Priority booking badge on applications
                  </li>
                </ul>
              </div>
              <Link href="/pricing" className="mt-6 block">
                <Button className="w-full">Subscribe with Stripe</Button>
              </Link>
            </Card>

            <Card className="flex flex-col justify-between border-indigo-500 p-6">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Pro Tutor Plan — $15</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Built for tutors scaling multiple batches and 1-on-1 slots.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Unlimited tuition posts (Free: 2)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Verified Pro Tutor badge on profile
                  </li>
                </ul>
              </div>
              <Link href="/pricing" className="mt-6 block">
                <Button className="w-full">Subscribe with Stripe</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Extra Section 1 — How MentorLagbe Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            How MentorLagbe Works
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Get started in minutes as a student or tutor.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Create Your Account",
              desc: "Sign up as a Student or Tutor with BetterAuth and customize your profile.",
              icon: Users,
            },
            {
              step: "02",
              title: "Search or Post Tuitions",
              desc: "Students filter approved tuitions; Tutors publish batches moderated by Admins.",
              icon: Search,
            },
            {
              step: "03",
              title: "Apply & Start Learning",
              desc: "Submit applications, track status in real time, and upgrade via Stripe anytime.",
              icon: ShieldCheck,
            },
          ].map((item) => (
            <Card key={item.step} className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <item.icon className="h-8 w-8 text-indigo-600" />
                <span className="text-2xl font-bold text-slate-200 dark:text-slate-700">
                  {item.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Extra Section 2 — Top Subjects & Platform Stats */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Popular Subjects & Community Impact
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Mathematics", tag: "SSC, HSC & Calculus" },
              { name: "Physics", tag: "Board & A-Level Prep" },
              { name: "Programming", tag: "Python, TypeScript & Next.js" },
              { name: "IELTS", tag: "Academic & General" },
            ].map((sub) => (
              <Link key={sub.name} href={`/tuitions?search=${encodeURIComponent(sub.name)}`}>
                <Card className="p-5 transition-colors hover:border-indigo-500">
                  <CardHeader className="p-0">
                    <CardTitle className="text-base">{sub.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 pt-1 text-sm text-slate-500">
                    {sub.tag}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

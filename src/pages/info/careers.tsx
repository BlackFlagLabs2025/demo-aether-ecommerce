import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

const departments = [
  { name: "Engineering", count: 12 },
  { name: "Product", count: 5 },
  { name: "Design", count: 3 },
  { name: "Operations", count: 4 },
  { name: "Marketing", count: 2 }
];

const openings = [
  {
    title: "Senior Quantum Engineer",
    department: "Engineering",
    location: "Neo San Francisco, CA",
    type: "Full-time",
    remote: true
  },
  {
    title: "AI/ML Research Scientist",
    department: "Engineering",
    location: "Tokyo, Japan",
    type: "Full-time",
    remote: false
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    remote: true
  },
  {
    title: "Neural Interface Developer",
    department: "Engineering",
    location: "Neo San Francisco, CA",
    type: "Full-time",
    remote: false
  },
  {
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
    remote: true
  },
  {
    title: "Supply Chain Analyst",
    department: "Operations",
    location: "Neo San Francisco, CA",
    type: "Full-time",
    remote: false
  }
];

const benefits = [
  { icon: "💰", title: "Competitive Compensation", description: "Top-tier salaries plus equity packages" },
  { icon: "🏥", title: "Full Healthcare", description: "Medical, dental, vision, and neural care" },
  { icon: "🏖️", title: "Unlimited PTO", description: "Take the time you need to recharge" },
  { icon: "🏠", title: "Remote-First", description: "Work from anywhere in the quantum mesh" },
  { icon: "📚", title: "Learning Budget", description: "$5,000 annual education allowance" },
  { icon: "🧠", title: "Neural Upgrades", description: "Free access to Aether neural products" }
];

export default function CareersPage() {
  return (
    <InfoPageLayout
      title="Careers at Aether"
      subtitle="Join us in building the future of commerce. We're looking for exceptional people."
    >
      <div className="space-y-12">
        {/* Hero Statement */}
        <section>
          <Card glassEffect glow>
            <CardContent className="p-8 text-center">
              <p className="text-xl text-zinc-300 leading-relaxed max-w-2xl mx-auto">
                We're not just building a company—we're building the infrastructure for how humanity will transact for the next century. If that excites you, we want to hear from you.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Benefits */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Why Work Here</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title} glassEffect hover>
                <CardContent className="p-6">
                  <div className="text-3xl mb-3">{benefit.icon}</div>
                  <h3 className="font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-zinc-400">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Department Filter */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Open Positions</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            <button className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full text-cyan-400 text-sm font-medium">
              All Departments ({openings.length})
            </button>
            {departments.map((dept) => (
              <button
                key={dept.name}
                className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-400 text-sm font-medium hover:border-cyan-500/30 hover:text-white transition-colors"
              >
                {dept.name} ({dept.count})
              </button>
            ))}
          </div>

          {/* Job Listings */}
          <div className="space-y-4">
            {openings.map((job, index) => (
              <Card key={index} glassEffect hover>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <span className="text-zinc-400">{job.department}</span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-400">{job.location}</span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-400">{job.type}</span>
                        {job.remote && (
                          <Badge variant="success" size="sm">Remote OK</Badge>
                        )}
                      </div>
                    </div>
                    <Button variant="primary" size="sm">
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Culture */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Our Culture</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Innovation First</h3>
                  <p className="text-sm text-zinc-400">We encourage bold ideas and give you the resources to pursue them.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Diverse & Inclusive</h3>
                  <p className="text-sm text-zinc-400">We believe the best ideas come from diverse perspectives.</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Work-Life Balance</h3>
                  <p className="text-sm text-zinc-400">Results matter, not hours. Take time to recharge and come back stronger.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Growth Mindset</h3>
                  <p className="text-sm text-zinc-400">We invest heavily in your professional development and career growth.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section>
          <Card glassEffect glow>
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Don't see a role that fits?</h2>
              <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                We're always looking for exceptional talent. Send us your resume and tell us why you'd be a great addition to the Aether team.
              </p>
              <Button variant="neon" size="lg">
                Submit General Application
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </InfoPageLayout>
  );
}

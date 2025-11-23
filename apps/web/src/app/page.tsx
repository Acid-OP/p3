export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30">
            <span className="text-purple-300 text-sm font-medium">
              🛡️ AI-Powered Security Scanner
            </span>
          </div>
          <h1 className="text-6xl font-bold text-white mb-6">
            Code Guardian
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Real vulnerability detection powered by AI. Not just another wrapper.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon="🔍"
            title="Deep AST Analysis"
            description="Custom Abstract Syntax Tree parsing for genuine code understanding"
          />
          <FeatureCard
            icon="🎯"
            title="Taint Analysis"
            description="Track data flow across functions to find real vulnerabilities"
          />
          <FeatureCard
            icon="🧪"
            title="End-to-End Testing"
            description="Validates exploits and fixes in sandboxed environments"
          />
          <FeatureCard
            icon="🤖"
            title="AI-Powered Fixes"
            description="GPT-4 generates secure code replacements with explanations"
          />
          <FeatureCard
            icon="📊"
            title="Zero False Positives"
            description="AI validates findings to eliminate false alarms"
          />
          <FeatureCard
            icon="⚡"
            title="Real-Time Scanning"
            description="GitHub PR integration with instant security feedback"
          />
        </div>

        {/* Status */}
        <div className="mt-16 text-center">
          <div className="inline-block px-6 py-3 bg-green-500/20 rounded-lg border border-green-500/30">
            <span className="text-green-300 font-medium">
              ✅ Monorepo Ready • Backend + Frontend • Turborepo Configured
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10 hover:border-purple-500/50 transition-all">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}


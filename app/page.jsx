import ConnectWallet from "../components/ConnectWallet";
import Dashboard from "../components/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="max-w-7xl mx-auto p-4 md:p-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            StackPay
          </h1>
          <p className="mt-2 text-gray-400 text-lg">
            Decentralized Payroll & Salary Streaming on Stacks
          </p>
          <div className="mt-6">
            <ConnectWallet />
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-12">
          <Dashboard />
        </div>
      </div>
    </main>
  );
}
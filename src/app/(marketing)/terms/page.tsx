export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Terms of Service</h1>
      <div className="mt-8 space-y-4 text-sm text-muted-foreground">
        <p>By using E-Wealth, you agree to these terms. Please read them carefully.</p>
        <h3 className="text-base font-semibold text-foreground">Account Registration</h3>
        <p>You must be 18 or older to use this platform. You are responsible for maintaining your account security.</p>
        <h3 className="text-base font-semibold text-foreground">Earnings</h3>
        <p>Earnings are credited after task completion verification. Fraudulent activity will result in account suspension and forfeiture of earnings.</p>
        <h3 className="text-base font-semibold text-foreground">Withdrawals</h3>
        <p>Withdrawals are processed subject to minimum amount requirements and verification checks.</p>
        <h3 className="text-base font-semibold text-foreground">Termination</h3>
        <p>We reserve the right to suspend or terminate accounts that violate our policies.</p>
      </div>
    </div>
  );
}

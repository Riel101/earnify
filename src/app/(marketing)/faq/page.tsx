const faqs = [
  { q: "How do I earn money?", a: "Complete tasks such as surveys, app installs, sign-ups, and watching videos. Each task has a reward amount displayed." },
  { q: "How do I withdraw my earnings?", a: "Go to the Withdraw page, enter your bank details, and request a withdrawal. Minimum withdrawal amount applies." },
  { q: "How long do withdrawals take?", a: "Withdrawals are typically processed within 24-48 hours after approval." },
  { q: "Is there a referral program?", a: "Yes! Earn 10% of your referrals' completed earnings. Share your referral link to start earning." },
  { q: "What are daily rewards?", a: "Check in daily to claim rewards. Build your streak for bigger bonuses." },
  { q: "Is my data secure?", a: "Yes, we use industry-standard security measures to protect your data and earnings." },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
      <div className="mt-8 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-lg border p-4">
            <h3 className="font-semibold">{faq.q}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

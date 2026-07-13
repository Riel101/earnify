const FLUTTERWAVE_BASE = "https://api.flutterwave.com/v3";

function getHeaders() {
  return {
    Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
    "Content-Type": "application/json",
  };
}

export async function initiateTransfer(params: {
  amount: number;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  narration?: string;
  reference: string;
}) {
  const res = await fetch(`${FLUTTERWAVE_BASE}/transfers`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      amount: params.amount,
      bank_code: params.bankCode,
      account_bank: params.bankCode,
      account_number: params.accountNumber,
      account_name: params.accountName,
      narration: params.narration || "E-Wealth Withdrawal",
      reference: params.reference,
      currency: "NGN",
    }),
  });

  return res.json();
}

export async function verifyTransfer(id: number) {
  const res = await fetch(`${FLUTTERWAVE_BASE}/transfers/${id}`, {
    headers: getHeaders(),
  });

  return res.json();
}

export async function getBanks(country = "NG") {
  const res = await fetch(`${FLUTTERWAVE_BASE}/banks/${country}`, {
    headers: getHeaders(),
  });

  return res.json();
}

export async function verifyTransaction(id: string) {
  const res = await fetch(`${FLUTTERWAVE_BASE}/transactions/${id}/verify`, {
    headers: getHeaders(),
  });

  return res.json();
}

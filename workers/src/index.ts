export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const verifHash = request.headers.get("verif-hash");
    if (!verifHash || verifHash !== env.FLUTTERWAVE_WEBHOOK_SECRET) {
      return new Response(JSON.stringify({ error: "Invalid signature" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    let body: string;
    try {
      body = await request.text();
      JSON.parse(body); // validate it's valid JSON
    } catch {
      return new Response(JSON.stringify({ error: "Invalid body" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const upstreamUrl = env.UPSTREAM_URL;
    if (!upstreamUrl) {
      return new Response(JSON.stringify({ error: "Upstream not configured" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const upstreamResponse = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-worker-secret": env.WORKER_SECRET,
        "x-forwarded-by": "flutterwave-webhook-proxy",
      },
      body,
    });

    const upstreamBody = await upstreamResponse.text();
    return new Response(upstreamBody, {
      status: upstreamResponse.status,
      headers: { "Content-Type": "application/json" },
    });
  },
};

import type { APIRoute } from 'astro';

export const prerender = false;

// Live Gumroad product permalinks for bibyColoring on csaonlineshop.gumroad.com
const VALID_PERMALINKS = ["axngqv", "nrnpql", "igrnfw", "jhzrwj"];

export const POST: APIRoute = async ({ request }) => {
  try {
    const { action, email, licenseKey } = await request.json();

    if (action === "verify_gumroad") {
      if (!licenseKey || !licenseKey.trim()) {
        return new Response(JSON.stringify({ success: false, error: "License key is required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }

      // Check across all bibyColoring Gumroad products
      for (const permalink of VALID_PERMALINKS) {
        const gumroadRes = await fetch("https://api.gumroad.com/v2/licenses/verify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            product_permalink: permalink,
            license_key: licenseKey.trim()
          })
        });
        const data = await gumroadRes.json();
        if (data.success) {
          return new Response(JSON.stringify({
            success: true,
            message: "bibyColoring Pass verified! Full studio unlocked.",
            purchaser_email: data.purchase?.email,
            tier: permalink
          }), {
            status: 200,
            headers: { "Content-Type": "application/json" }
          });
        }
      }

      return new Response(JSON.stringify({
        success: false,
        error: "Invalid Gumroad License Key. Please check your purchase receipt."
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (action === "magic_link") {
      if (!email || !email.includes("@")) {
        return new Response(JSON.stringify({ success: false, error: "Valid email is required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      return new Response(JSON.stringify({
        success: true,
        message: `Instant access granted for ${email}`,
        code
      }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(JSON.stringify({ success: false, error: "Invalid action" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

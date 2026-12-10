// Google Search Console ownership proof. Google requests this exact address
// and expects the exact line below. Do not delete while the property is verified.
export const dynamic = "force-static"

export function GET() {
  return new Response("google-site-verification: googlebf05240d29cf1622.html", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}

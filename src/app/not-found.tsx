import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="not-found shell"><span className="section-eyebrow">404 / NOT FOUND</span><h1>This route doesn&apos;t exist.</h1><p>The page may have moved, or the address may be incorrect.</p><Link className="button button-primary" href="/">Return to portfolio <span>↗</span></Link></main>;
}

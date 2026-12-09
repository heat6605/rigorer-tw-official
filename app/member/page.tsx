import { SiteFooter, SiteHeader } from "../components/SiteHeader";
import { LINE_URL } from "../catalog";

export default function MemberPage() {
  return <main className="site-shell member-page">
    <SiteHeader active="member" />
    <section className="line-cta">
      <span>OFFICIAL CUSTOMER SERVICE</span>
      <h2>請直接聯繫<br />LINE 官方客服</h2>
      <a href={LINE_URL} target="_blank" rel="noreferrer">前往 LINE 官方客服 <b>↗</b></a>
    </section>
    <SiteFooter />
  </main>;
}

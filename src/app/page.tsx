import Lockup from "@/components/Lockup";
import HomeScript from "@/components/HomeScript";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import Intro from "@/components/Intro";
import Lens from "@/components/Lens";
import { bakerEducation } from "@/content/practices";
import "@/styles/home.css";

export default function Home() {
  return (
    <>


<Intro />
<Nav />

<div className="opener" id="top">
  <div className="film" id="film" style={{ backgroundImage: "url(/film/home-desktop-poster.jpg)" }}>
    <video id="vid" muted playsInline preload="auto" poster="/film/home-desktop-poster.jpg" aria-hidden="true"></video>
    <video id="loopOpen" className="loop" src="/film/loop-open.mp4" muted playsInline loop preload="auto" aria-hidden="true"></video>
    <video id="loopWater" className="loop" src="/film/loop-water.mp4" muted playsInline loop preload="auto" aria-hidden="true"></video>
    <div className="loader" id="loader">Loading</div>
  </div>
  <div className="stops">
    <section className="stop wrap">
      <div className="open">
        <h1 className="kick">American Change &amp; Grow</h1>
        <p className="line"><span className="ln">A senior-led turnaround</span><span className="ln">and restructuring firm.</span></p>
      </div>
      <div className="scroll-hint">Scroll down to discover</div>
    </section>
    <section className="stop wrap">
      <div className="block right">
        <h2 className="hl"><span className="ln">Senior operators</span><span className="ln">for companies</span><span className="ln">under pressure.</span></h2>
      </div>
    </section>
    <section className="stop wrap">
      <div className="block">
        <h2 className="hl"><span className="ln">Turnaround, restructuring,</span><span className="ln">refinancing and interim leadership</span><span className="ln">for the middle market.</span></h2>
        <div className="arrive">
          <a className="tel" href="tel:+14048803381">+1 (404) 880-3381</a>
          <a className="go mag" href="#contact">Discuss a situation <i><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></i></a>
        </div>
      </div>
    </section>
  </div>
</div>

<div className="peek" id="peek" aria-hidden="true"><img id="peekimg" alt="" /><span className="cap" id="peekcap"></span></div>
<div className="cur" id="cur" aria-hidden="true"></div>
<main className="doc">
  <section className="d wrap">
    <div className="grid">
      <div className="label">Who we are</div>
      <div>
        <Lens />
        <p className="statement rv">We are the people a lender, a board or a sponsor calls when a business is in trouble and the plan has to work the <em>first</em> time.</p>
        <p className="lead rv lens-sub">American Change &amp; Grow is a senior-led advisory firm. The managing director you meet on the first call runs the engagement, sits in the room with your lenders, and stays until the company is stable.</p>
      </div>
    </div>
  </section>

  <section className="d wrap" id="situations">
    <div className="topo" id="topo" aria-hidden="true"><canvas id="topoCanvas"></canvas></div>
    <div className="grid">
      <div className="label">Situations</div>
      <div>
        <h2 className="sec rv">We are usually called in one of five moments.</h2>
        <ul className="sit rv mt48">
          <li data-src="/film/turnaround-hero-peek.jpg" data-pos="50% 45%" data-cap="The light beginning to break"><a href="/turnaround"><span className="n">01</span><span className="t">Turnaround and Restructuring</span><p className="w">Liquidity is tightening and the 13-week forecast is no longer a formality. We stabilize cash, rebuild the plan, and give management and lenders one set of numbers.</p><span className="arr"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a></li>
          <li data-src="/film/transactions-hero-peek.jpg" data-pos="50% 50%" data-cap="Two rivers meeting"><a href="/transactions"><span className="n">02</span><span className="t">Refinancing and M&amp;A</span><p className="w">A facility is maturing, a covenant has tripped, or a sale has fallen through. We run the process and negotiate terms the business can live with.</p><span className="arr"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a></li>
          <li data-src="/film/value-hero-peek.jpg" data-pos="50% 50%" data-cap="The valley in full sun"><a href="/value-creation"><span className="n">03</span><span className="t">Value Creation</span><p className="w">The business is sound but the margin isn't. We find the operating improvements that are already there and put them into the P&amp;L, starting in the first quarter.</p><span className="arr"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a></li>
          <li data-src="/film/interim-hero-peek.jpg" data-pos="45% 50%" data-cap="The one lit house"><a href="/interim-leadership"><span className="n">04</span><span className="t">Interim Management</span><p className="w">The seat needs an operator now. We step in as interim CEO, CRO, CFO or COO with authority to act, and hand back a business in better order.</p><span className="arr"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a></li>
          <li data-src="/film/ai-peek.jpg" data-pos="50% 50%" data-cap="Rendered light, gathering"><a href="/operational-ai"><span className="n">05</span><span className="t">Operational AI</span><p className="w">Agents built into the finance, operations and reporting work of the companies we run, so a lean team sees further and moves faster.</p><span className="arr"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></span></a></li>
        </ul>
      </div>
    </div>
  </section>

  <section className="d wrap paper" id="people">
    <div className="grid">
      <div className="label">People</div>
      <div>
        <h2 className="sec rv">The person on the first call is the person in the room.</h2>
        <div className="people rv mt56">
          <div className="person"><div className="ph has"><img src="/people/baker-smith.jpg" alt="Baker Smith" loading="lazy" /></div><h3>Baker Smith</h3><div className="r">Managing Director</div><p>Baker Smith has more than 30 years in crisis management, turnaround planning and strategic advice to owners, lenders, creditors and investors. He has led more than four hundred turnaround teams for companies from a few million to several billion dollars in revenue, serving as CEO, CRO, COO, trustee and director. A Certified Turnaround Professional, he is a past president of the Association of Certified Turnaround Professionals and a past vice president of the Turnaround Management Association.</p><ul className="edu">{bakerEducation.map((e) => (<li key={e}>{e}</li>))}</ul></div>
          <div className="person"><div className="ph has"><img src="/people/michael-edelschick.jpg" alt="Michael A. Edelschick" loading="lazy" /></div><h3>Michael A. Edelschick</h3><div className="r">Senior Director</div><p>Michael Edelschick is a senior financial executive with nearly 30 years of professional experience, including more than 20 years in restructuring advisory and operating CFO leadership. His career combines advising financially challenged businesses, leading corporate turnarounds, and managing complex financial and operational situations.</p><p>During ten years at BDO, he rose to Managing Director and led the firm’s national bankruptcy litigation practice, advising unsecured creditors’ committees, conducting financial investigations and supporting complex restructurings. Earlier in his career, he advised major labor unions on high-profile corporate restructurings, including General Motors, Goodyear and Dana Corporation.</p><p>Michael has also served as an operating CFO for three companies with combined annual revenues approaching $300 million. He led the post-bankruptcy turnaround of Seasons Supermarkets, restoring profitability, building financial infrastructure and establishing trust among stakeholders. He is a Certified Turnaround Professional, a Certified Insolvency and Restructuring Advisor and a Certified Fraud Examiner.</p><ul className="edu"><li>M.B.A., Yale School of Management</li><li>B.A., Wesleyan University</li></ul></div>
          <div className="person"><div className="ph has"><img src="/people/bowen-smith.jpg" alt="Bowen Silas Smith" loading="lazy" /></div><h3>Bowen Silas Smith</h3><div className="r">Director</div><p>Bowen Silas Smith is a restructuring and turnaround professional with a decade of experience repositioning distressed and underperforming companies across the Southeast. As Senior Manager of Business Restructuring &amp; Turnaround Services and Operational Value Creation at BDO, he led restructuring engagements for companies with $50M–$300M in revenue, including North Carolina’s largest bankruptcy of 2021.</p><p>His engagement record spans the full distress cycle: turning a company losing $1.5M annually into $700K of monthly profit and leading it to a successful exit; recapitalizing a $250M aerospace engineering firm and improving EBITDA by $18M and $5.6M in consecutive years; and uncovering a $32M, five-year fraud at a grain elevator burning $4M per week, then restructuring its hedging strategy to stop the outflow. Earlier, with Grant Thornton’s Strategic Solutions practice, he rebuilt a $150M hospital’s financial reporting ahead of a sale that returned lenders 90 cents on the dollar and designed a self-insurance program saving more than $60M annually.</p><p>Bowen brings an operator’s perspective to distressed situations: he has founded three companies and managed three exits. His earlier career includes venture portfolio management at Square 1 Bank and strategic valuation at PwC.</p><ul className="edu"><li>B.S., Winthrop University</li></ul></div>
          <div className="person"><div className="ph has"><img src="/people/david-dimarco.jpg" alt="David DiMarco" loading="lazy" /></div><h3>David DiMarco</h3><div className="r">Senior Manager</div><p>David DiMarco is a Senior Manager focused on growth strategy, process improvement and the office of the CFO. He works with owners and management teams to find where a business is losing time and margin, rebuild the reporting and processes behind its decisions, and put AI agents to work in finance and operations. His work centers on manufacturing and other operationally intensive companies, where better information and tighter processes show up directly in cash and earnings.</p><ul className="edu"><li>B.A., Temple University</li></ul></div>
          <div className="person"><div className="ph has"><img src="/people/carson-barngrover.jpg" alt="Carson Barngrover" loading="lazy" /></div><h3>Carson Barngrover</h3><div className="r">Associate</div><p>Carson Barngrover is an Associate working across business operations, project management, financial services and strategic research. He manages complex projects, evaluates business and financial information, and works directly with clients and stakeholders to support their decisions. His work spans financial planning, business development and operational management across a range of industries: assessing business challenges, reviewing organizational processes, conducting financial and market research, and developing the recommendations that move a business toward its objectives.</p><ul className="edu"><li>B.A., Tulane University</li></ul></div>
          <div className="person"><div className="ph has"><img src="/people/richard-harrison.jpg" alt="Richard Harrison III" loading="lazy" /></div><h3>Richard Harrison III</h3><div className="r">Marketing Manager</div><p>Richard Harrison III is a marketing specialist with five years of experience in Google Business Profile optimization, search engine optimization and social media marketing across multiple industries. His work centers on improving how businesses appear in Google Maps and organic search for the services they offer and the markets they serve: auditing listings, researching competitors and keywords, and building pages that answer the questions prospective customers ask before making contact. He tracks rankings, traffic, calls and qualified inquiries to identify which searches generate business, and aligns content across search and social channels with each client’s wider marketing goals.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section className="d wrap" id="proof">
    <div className="grid">
      <div className="label">Record</div>
      <div>
        <div className="figs rv">
          <div className="fig"><div className="n">30+</div><div className="l">Years in crisis management and turnarounds</div></div>
          <div className="fig"><div className="n">400+</div><div className="l">Turnaround teams led</div></div>
          <div className="fig"><div className="n">$1.2B</div><div className="l">Debt restructured or refinanced</div></div>
        </div>
        <div className="case rv">
          <div className="ctx">Hirschfeld Steel · Steel fabrication · Chief Restructuring Officer</div>
          <dl>
            <div className="row"><dt>Situation</dt><dd>Founded in 1962, the multi-state fabricator of major-league stadiums, iconic bridges and landmark office buildings defaulted on its bank loans when the economy turned.</dd></div>
            <div className="row"><dt>Action</dt><dd>An American Change &amp; Grow managing director was appointed Chief Restructuring Officer. A 13-week cash flow controlled operations while the turnaround plan was executed, the company recapitalized and its debt restructured.</dd></div>
            <div className="row"><dt>Outcome</dt><dd>With the business stabilized and profitability restored, a going-concern sale was achieved with a substantial return to the owners.</dd></div>
          </dl>
        </div>
        <p className="note rv mt20"><a href="/work" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>Fifteen engagements, from Pic &apos;n Pay to Rubie&apos;s Costume Company</a></p>
      </div>
    </div>
  </section>

  <section className="d mqsec" aria-label="Companies served">
    <div className="wrap"><div className="label" style={{ position: "static", paddingTop: 0, marginBottom: 36 }}>Companies served</div></div>
    <Marquee />
  </section>

  <section className="d wrap" id="how">
    <div className="grid">
      <div className="label">How we work</div>
      <div>
        <h2 className="sec rv">Calling us starts four things.</h2>
        <ol className="steps rv mt48">
          <li><div><h4>A conversation this week</h4><p>With a partner, not a business development team. We tell you plainly whether we're the right call.</p></div></li>
          <li><div><h4>A first read in days</h4><p>Cash, lenders, the three decisions that can't wait. Written so the board and the bank can read the same page.</p></div></li>
          <li><div><h4>A plan with a clock on it</h4><p>Weeks, not quarters. Who does what by when, and what we'll report every Friday.</p></div></li>
          <li><div><h4>A partner in the seat</h4><p>Through the plan, in the room, until the company is stable and the tooling is handed back.</p></div></li>
        </ol>
      </div>
    </div>
  </section>

  <section className="d wrap" id="contact">
    <div className="river" id="river" aria-hidden="true"><img id="riverImg" src="/film/dusk.jpg" alt="" loading="lazy" decoding="async" /><div className="wash"></div><div className="lamp" id="lamp"></div></div>
    <div className="contact">
      <div>
        <p className="big rv">If the situation is urgent, the first conversation is today.</p>
        <div className="lines rv">
          <b><a href="tel:+14048803381">+1 (404) 880-3381</a></b>
          <span>contact@acg-domain.com</span>
          <span>1100 Peachtree Street NE, Suite 900<br />Atlanta, Georgia</span>
        </div>
      </div>
      <form className="rv" id="form"><input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
        <div className="f"><label htmlFor="name">Name</label><input id="name" name="name" type="text" autoComplete="name" /></div>
        <div className="f"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" /></div>
        <div className="f"><label htmlFor="sit">The situation, in a line</label><textarea id="sit" name="situation"></textarea></div>
        <button className="go mag" type="submit">Send <i><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 6h10M7 2l4 4-4 4"/></svg></i></button>
        <p className="note" id="formnote">A managing director replies within one business day.</p>
      </form>
    </div>
  </section>

  <Footer />
</main>


      <HomeScript />
    </>
  );
}

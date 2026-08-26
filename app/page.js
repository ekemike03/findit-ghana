"use client";

import { useState } from "react";

const categories = [
  ["Products & Suppliers", "Find products, wholesalers, manufacturers and hard-to-find items."],
  ["Schools & Courses", "Compare schools, courses, fees, accommodation and requirements."],
  ["Jobs & Opportunities", "Search jobs, grants, tenders, scholarships and business opportunities."],
  ["Homes & Land", "Find houses, apartments, land and commercial spaces."],
  ["Cars & Parts", "Research vehicles, spare parts, prices and trusted sellers."],
  ["Travel", "Compare flights, hotels, tours and travel options."],
];

const plans = [
  ["Quick Search", "GH₵30", "Best for one simple request", ["Up to 5 suitable options", "Basic comparison", "Links/contact details"]],
  ["Deep Research", "GH₵100", "Best for important decisions", ["Up to 15 options", "Price & feature comparison", "Requirements/reviews check", "Clear recommendation"]],
  ["Premium Sourcing", "GH₵250+", "For serious buying & sourcing", ["Supplier/seller research", "Shortlist & negotiation support", "Custom research report", "Priority delivery"]],
];

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", category: "Products & Suppliers", request: "" });
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const text = `Hello FindIt Ghana, I need help with a search.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0ACategory: ${form.category}%0ARequest: ${form.request}`;
    window.open(`https://wa.me/233204029925?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <main>
      <nav className="nav">
        <a className="logo" href="#"><span>F</span> FindIt <b>Ghana</b></a>
        <div className="navlinks">
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#how">How it works</a>
          <a className="navbtn" href="#request">Request a Search</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroText">
          <div className="eyebrow">YOUR PERSONAL RESEARCH ASSISTANT</div>
          <h1>You tell us what you need.<br/><em>We find it.</em></h1>
          <p className="lead">Stop wasting hours searching. FindIt Ghana researches products, suppliers, schools, jobs, homes, cars, travel options and more — then gives you the best choices in one simple report.</p>
          <div className="heroBtns">
            <a className="primary" href="#request">Start a Search →</a>
            <a className="secondary" href="#how">See how it works</a>
          </div>
          <div className="trust"><span>✓</span> Human research &nbsp; <span>✓</span> Clear comparisons &nbsp; <span>✓</span> Ghana-focused</div>
        </div>
        <div className="searchCard">
          <div className="cardTop"><span className="dot"></span><span className="dot"></span><span className="dot"></span><b>FindIt Search Desk</b></div>
          <div className="searchQuestion">What are you looking for?</div>
          <div className="fakeInput">I need a reliable ready-to-wear fashion school… <span>⌕</span></div>
          <div className="result">
            <div className="miniLogo">1</div><div><strong>Best Match Found</strong><p>8 options compared · fees checked · accommodation checked</p></div>
          </div>
          <div className="result">
            <div className="miniLogo">2</div><div><strong>Price Comparison</strong><p>Current options organized for easy decision-making</p></div>
          </div>
          <div className="result">
            <div className="miniLogo">3</div><div><strong>Recommendation</strong><p>We explain which option fits your request best</p></div>
          </div>
        </div>
      </section>

      <section className="strip"><div><strong>Save hours.</strong> Get researched options instead of endless searches.</div><div><strong>Pay only</strong> for the research you need.</div><div><strong>Delivered</strong> through WhatsApp or email.</div></section>

      <section id="services" className="section">
        <div className="sectionHead"><div className="eyebrow">WHAT WE SEARCH</div><h2>Almost anything you need to find.</h2><p>Give us the question. We'll do the digging, checking and comparing.</p></div>
        <div className="grid">
          {categories.map(([title, desc], i) => <div className="service" key={title}><div className="icon">{["⌕","▣","↗","⌂","◉","✈"][i]}</div><h3>{title}</h3><p>{desc}</p><a href="#request">Request this →</a></div>)}
        </div>
      </section>

      <section id="how" className="how">
        <div className="sectionHead"><div className="eyebrow">HOW IT WORKS</div><h2>Simple from start to finish.</h2></div>
        <div className="steps">
          <div><b>01</b><h3>Tell us what you need</h3><p>Send your request by the form or WhatsApp. Be as specific as you like.</p></div>
          <div><b>02</b><h3>We research</h3><p>We search multiple sources, compare options and check the details that matter.</p></div>
          <div><b>03</b><h3>You get the shortlist</h3><p>Receive a clear, useful report with options, prices, links and our recommendation.</p></div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="sectionHead"><div className="eyebrow">SIMPLE PRICING</div><h2>Choose the level of research you need.</h2></div>
        <div className="pricing">
          {plans.map(([name, price, sub, features], i) => <div className={"priceCard " + (i===1 ? "featured" : "")} key={name}>
            {i===1 && <div className="badge">MOST POPULAR</div>}
            <h3>{name}</h3><div className="price">{price}</div><p>{sub}</p>
            <ul>{features.map(f => <li key={f}>✓ {f}</li>)}</ul>
            <a href="#request" className={i===1 ? "primary full" : "secondary full"}>Choose {name}</a>
          </div>)}
        </div>
        <p className="smallnote">Large sourcing projects and business research are quoted individually.</p>
      </section>

      <section id="request" className="request">
        <div className="requestCopy">
          <div className="eyebrow">START YOUR SEARCH</div>
          <h2>What do you need us to find?</h2>
          <p>Tell us what you're looking for. We'll review your request and contact you on WhatsApp with the next step and payment instructions.</p>
          <div className="contactBox"><strong>Fastest option</strong><br/>Submit the form and continue on WhatsApp.</div>
        </div>
        <form onSubmit={submit}>
          <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Aisha" /></label>
          <label>WhatsApp number<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+233 ..." /></label>
          <label>What do you need?<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(([x])=><option key={x}>{x}</option>)}<option>Other</option></select></label>
          <label>Describe your request<textarea required value={form.request} onChange={e=>setForm({...form,request:e.target.value})} placeholder="Example: Find 5 ready-to-wear fashion schools in Eastern Nigeria with current fees, accommodation and industrial machines..." /></label>
          <button className="primary" type="submit">Send My Request →</button>
          {sent && <p className="success">Your request is ready in WhatsApp. Send the message to start.</p>}
        </form>
      </section>

      <footer><div className="logo"><span>F</span> FindIt <b>Ghana</b></div><p>We search. You save time.</p><div>© 2026 FindIt Ghana. Research service.</div></footer>
    </main>
  );
}

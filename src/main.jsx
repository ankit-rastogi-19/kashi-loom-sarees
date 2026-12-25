import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Menu, X, ArrowRight, ArrowUpRight, MapPin, Factory, Package, BadgeCheck,
  Truck, MessageCircle, Mail, Instagram, ChevronDown, CheckCircle2, Send,
  Layers3, Scissors, ScrollText, Store, ShoppingBag, Globe2, FileDown,
  ShieldCheck, Phone, Sparkles, Search, Filter, ChevronLeft, ChevronRight, ZoomIn, Heart, ShoppingBag as BagIcon
} from 'lucide-react';
import './styles.css';

// Replace these sample editorial images with your own product and workshop photographs before launch.
const photos = {
  hero: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=88',
  red: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
  purple: 'https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=900&q=85',
  green: 'https://images.unsplash.com/photo-1610189020068-9e9b2f7e5a0c?auto=format&fit=crop&w=900&q=85',
  pink: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=900&q=85',
  loom: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=85',
  detail: 'https://images.unsplash.com/photo-1603217192097-13c3065229e7?auto=format&fit=crop&w=1000&q=85'
};

const products = [
  { code: 'KHS-001', name: 'Classic Bridal Weave', type: 'Bridal', fabric: 'Silk', image: photos.red, gallery: [photos.red, photos.detail, photos.purple], note: 'Rich festive colour story', colour: 'Maroon', weave: 'Zari work', origin: 'Varanasi, Uttar Pradesh' },
  { code: 'KHS-002', name: 'Royal Violet Zari', type: 'Zari', fabric: 'Silk', image: photos.purple, gallery: [photos.purple, photos.detail, photos.red], note: 'Intricate woven detailing', colour: 'Violet', weave: 'Decorative zari', origin: 'Varanasi, Uttar Pradesh' },
  { code: 'KHS-003', name: 'Emerald Heritage', type: 'Traditional', fabric: 'Silk', image: photos.green, gallery: [photos.green, photos.red, photos.detail], note: 'Traditional motifs and borders', colour: 'Emerald Green', weave: 'Traditional motifs', origin: 'Varanasi, Uttar Pradesh' },
  { code: 'KHS-004', name: 'Rose Garden Weave', type: 'Traditional', fabric: 'Silk Blend', image: photos.pink, gallery: [photos.pink, photos.detail, photos.purple], note: 'Soft colour palette', colour: 'Rose Pink', weave: 'Woven pattern', origin: 'Varanasi, Uttar Pradesh' },
  { code: 'KHS-005', name: 'Banaras Festive Edit', type: 'Bridal', fabric: 'Silk Blend', image: photos.detail, gallery: [photos.detail, photos.red, photos.pink], note: 'Designed for celebrations', colour: 'Festive Mix', weave: 'Decorative border', origin: 'Varanasi, Uttar Pradesh' },
  { code: 'KHS-006', name: 'Signature Silk Border', type: 'Zari', fabric: 'Silk', image: photos.red, gallery: [photos.red, photos.green, photos.purple], note: 'Statement border design', colour: 'Classic Red', weave: 'Signature border', origin: 'Varanasi, Uttar Pradesh' }
];
const collections = [
  { name: 'Bridal & Wedding', tag: 'Celebration edits', image: photos.red, desc: 'Statement sarees for wedding seasons and special occasions.' },
  { name: 'Silk Collections', tag: 'Timeless textures', image: photos.purple, desc: 'Explore silk-based styles and classic Banarasi-inspired designs.' },
  { name: 'Zari Weaves', tag: 'Intricate detailing', image: photos.green, desc: 'A selection of designs featuring decorative zari work.' },
  { name: 'Traditional Colours', tag: 'Everyday heritage', image: photos.pink, desc: 'Graceful colour stories for festive and occasion wear.' }
];
const businessTypes = [
  { icon: Store, title: 'Retail Stores', desc: 'Sourcing options for saree shops and multi-brand retailers.' },
  { icon: ShoppingBag, title: 'Boutiques & Designers', desc: 'Explore curated styles for boutique and designer collections.' },
  { icon: Package, title: 'Bulk & Wholesale Buyers', desc: 'Discuss quantity, assortment, availability and trade pricing.' },
  { icon: Globe2, title: 'Distributors & Export Enquiries', desc: 'Connect with us for domestic and international trade enquiries.' }
];

function Logo() {
  return <a className="brand" href="#home" aria-label="Kashi loom Saree home">
    <span className="brand-mark"><span>काशी</span><small>✦</small></span>
    <span className="brand-copy"><strong>KASHI</strong><small>LOOM SAREE</small></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const [category, setCategory] = useState('All');
  const [form, setForm] = useState({ name: '', business: '', phone: '', email: '', city: '', quantity: '', interest: 'Banarasi Sarees', message: '' });
  const [faqOpen, setFaqOpen] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState({ show: false, x: 50, y: 50 });
  const [quantity, setQuantity] = useState(1);
  const nav = [['Home','#home'],['Collections','#collections'],['Manufacturing','#manufacturing'],['Wholesale','#wholesale'],['About Us','#about'],['Contact','#contact']];
  const filteredProducts = useMemo(() => category === 'All' ? products : products.filter(p => p.type === category), [category]);
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }));
  const whatsappText = `Hello Kashi Loom Saree, I would like to enquire about wholesale supply. Name: ${form.name}; Business: ${form.business}; Phone: ${form.phone}; City: ${form.city}; Quantity: ${form.quantity}; Interest: ${form.interest}; Message: ${form.message}`;
  // Add your official WhatsApp number in international format, without + or spaces.
  const whatsappNumber = '';
  const whatsapp = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}` : `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
  const go = (label, href) => { setActive(label); setMenuOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };
  const submit = (e) => { e.preventDefault(); window.open(whatsapp, '_blank', 'noopener,noreferrer'); };
  const openProduct = (product) => { setSelectedProduct(product); setActiveImage(0); setZoom({ show: false, x: 50, y: 50 }); setQuantity(1); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const productEnquiry = (product) => { const msg = `Hello Kashi Loom Saree, I am interested in ${product.name} (${product.code}). Please share wholesale price, available stock and MOQ. Quantity: ${quantity}.`; window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer'); };
  const handleZoomMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ show: true, x: ((e.clientX-r.left)/r.width)*100, y: ((e.clientY-r.top)/r.height)*100 }); };
  const faqs = [
    ['Do you offer wholesale supply?', 'Yes. Share your business details and required quantity through the enquiry form. Our team can discuss availability and trade terms.'],
    ['How can I get the latest catalogue?', 'Use the wholesale enquiry form or WhatsApp link to request the current catalogue and product availability.'],
    ['What is the minimum order quantity?', 'Minimum quantities may vary by design and availability. Please contact us with the styles you are interested in.'],
    ['Can I enquire about a specific design?', 'Yes. Mention the product code or attach a reference image when contacting our team.']
  ];

  return <>
    <div className="topbar"><div className="container topbar-inner">
      <span><MapPin size={14}/> Varanasi, Uttar Pradesh</span><i/>
      <span><Factory size={15}/> Manufacturing & Sourcing</span><i/>
      <span><Package size={15}/> Wholesale & Bulk Enquiries</span><i/>
      <span><Truck size={15}/> Dispatch Across India</span>
    </div></div>
    <header className="header"><div className="container nav-wrap">
      <Logo/>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{nav.map(([label, href]) => <a key={label} className={active === label ? 'active' : ''} href={href} onClick={e => { e.preventDefault(); go(label, href); }}>{label}{label === 'Collections' && <ChevronDown size={13}/>}</a>)}</nav>
      <a className="nav-cta" href="#wholesale" onClick={() => setMenuOpen(false)}><MessageCircle size={16}/> Wholesale Enquiry</a>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </div></header>

    <main>
      {selectedProduct ? <ProductDetail product={selectedProduct} activeImage={activeImage} setActiveImage={setActiveImage} zoom={zoom} setZoom={setZoom} handleZoomMove={handleZoomMove} quantity={quantity} setQuantity={setQuantity} onBack={() => setSelectedProduct(null)} onEnquire={() => productEnquiry(selectedProduct)} /> : <>
      <section className="hero" id="home">
        <div className="hero-image" style={{ backgroundImage: `linear-gradient(90deg,rgba(49,7,17,.96) 0%,rgba(65,13,24,.82) 42%,rgba(65,13,24,.10) 100%),url(${photos.hero})` }}/>
        <div className="container hero-content">
          <div className="eyebrow light"><span/> THE WEAVING HERITAGE OF KASHI <span/></div>
          <h1>Banarasi heritage.<br/><em>Wholesale made personal.</em></h1>
          <p>Explore saree collections and connect with Kashi Loom Saree for manufacturing, wholesale and bulk supply enquiries.</p>
          <div className="hero-actions"><a className="btn btn-gold" href="#products">Explore Catalogue <ArrowRight size={17}/></a><a className="btn btn-outline" href="#wholesale"><MessageCircle size={17}/> Request Trade Pricing</a></div>
          <div className="hero-note"><span className="note-line"/> A thoughtful partnership, woven around the craft of Banaras.</div>
        </div>
        <div className="hero-seal"><span>✦</span><small>ROOTED<br/>IN KASHI</small><span>✦</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-grid">
        <div><Factory/><span><b>Manufacturer Enquiries</b><small>Connect with our team</small></span></div>
        <div><Layers3/><span><b>Wholesale Collections</b><small>For trade buyers</small></span></div>
        <div><ShieldCheck/><span><b>Quality Focus</b><small>Product details on request</small></span></div>
        <div><Truck/><span><b>Bulk Dispatch</b><small>Discuss delivery options</small></span></div>
      </div></section>

      <section className="section buyer-section"><div className="container">
        <div className="section-heading compact"><div className="eyebrow"><span/> WHO WE WORK WITH <span/></div><h2>Wholesale solutions for <em>your business</em></h2><p>Whether you run a store, boutique or distribution business, start a conversation with our team.</p></div>
        <div className="buyer-grid">{businessTypes.map(({icon: Icon, title, desc}) => <article className="buyer-card" key={title}><span className="buyer-icon"><Icon size={23}/></span><h3>{title}</h3><p>{desc}</p><a href="#wholesale">Discuss your requirement <ArrowUpRight size={15}/></a></article>)}</div>
      </div></section>

      <section className="section collections" id="collections"><div className="container"><div className="section-heading"><div className="eyebrow"><span/> CURATED CATEGORIES <span/></div><h2>Discover the art of <em>Banaras</em></h2><p>Browse a selection of collection themes. Ask us for current designs, colours and availability.</p></div>
        <div className="collection-grid">{collections.map((item,i)=><article className="collection-card" key={item.name}><div className="collection-img"><img src={item.image} alt={`${item.name} saree collection`} loading="lazy"/><span className="card-index">0{i+1}</span></div><div className="collection-info"><div><small>{item.tag}</small><h3>{item.name}</h3></div><a href="#wholesale" aria-label={`Enquire about ${item.name}`}><ArrowUpRight/></a></div><p>{item.desc}</p></article>)}</div>
      </div></section>

      <section className="section products-section" id="products"><div className="container">
        <div className="section-heading product-heading"><div><div className="eyebrow"><span/> PRODUCT LOOKBOOK</div><h2>Featured <em>design stories</em></h2><p>Illustrative catalogue cards. Confirm actual fabric, weave and stock with our team.</p></div><a className="text-link" href="#wholesale">Request full catalogue <ArrowRight size={16}/></a></div>
        <div className="filter-row"><span><Filter size={15}/> Browse by style</span>{['All','Bridal','Zari','Traditional'].map(c=><button key={c} className={category===c?'filter active-filter':'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{filteredProducts.map(product=><article className="product-card" key={product.code} onClick={() => openProduct(product)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && openProduct(product)}><div className="product-photo"><img src={product.image} alt={product.name} loading="lazy"/><span>{product.type}</span><button className="quick-view" onClick={e=>{e.stopPropagation();openProduct(product);}}>Quick View <ZoomIn size={15}/></button></div><div className="product-body"><small>{product.code}</small><h3>{product.name}</h3><p>{product.note}</p><div className="product-foot"><span>{product.fabric}</span><button type="button" onClick={e=>{e.stopPropagation();openProduct(product);}}>View Details <ArrowUpRight size={15}/></button></div></div></article>)}</div>
      </div></section>

      <section className="manufacturing" id="manufacturing"><div className="manufacturing-photo"><img src={photos.loom} alt="Textile weaving workspace - replace with your own workshop photograph" loading="lazy"/><div className="photo-caption"><span className="play"><Sparkles size={16}/></span><span><b>Our craft, up close</b><small>Showcase your real workshop here</small></span></div></div>
        <div className="manufacturing-copy"><div className="eyebrow"><span/> OUR MANUFACTURING JOURNEY</div><h2>From design selection<br/>to <em>finished weave.</em></h2><p className="lead">Give buyers a closer look at how your sarees are developed, woven, checked and prepared for dispatch. Add original workshop photos and videos to tell your story.</p>
          <div className="process">{[[ScrollText,'Design & Selection'],[Scissors,'Yarn & Preparation'],[Layers3,'Weaving Process'],[BadgeCheck,'Finishing & Checking']].map(([Icon,label],i)=><div className="process-step" key={label}><span className="process-icon"><Icon size={20}/></span><small>0{i+1}</small><b>{label}</b>{i<3&&<ArrowRight className="process-arrow" size={16}/>}</div>)}</div>
          <a className="btn btn-maroon" href="#about">About Our Craft <ArrowRight size={16}/></a>
        </div>
      </section>

      <section className="about-band" id="about"><div className="container about-inner"><div><div className="eyebrow light"><span/> KASHI LOOM SAREE</div><h2>Inspired by Banaras.<br/><em>Focused on lasting partnerships.</em></h2></div><div className="about-text"><p>Kashi Loom Saree brings together a love for Banarasi textile traditions and a business-first approach to wholesale enquiries. We invite retailers, boutiques and trade buyers to explore our range and speak with us about their sourcing needs.</p><a className="light-link" href="#contact">Connect with our team <ArrowRight size={16}/></a></div></div></section>

      <section className="section why-section"><div className="container why-layout"><div><div className="eyebrow"><span/> WORK WITH KASHI</div><h2>A clear process for <em>trade enquiries.</em></h2><p>We keep the first step simple: tell us about your business and the collection you need. Our team can then discuss designs, quantities, availability and delivery.</p></div><div className="why-steps"><div><b>01</b><span><strong>Share your requirement</strong><small>Tell us your preferred styles and quantity.</small></span></div><div><b>02</b><span><strong>Discuss collection & pricing</strong><small>Confirm available designs and trade terms.</small></span></div><div><b>03</b><span><strong>Confirm your order</strong><small>Finalise order details and dispatch plan.</small></span></div></div></div></section>

      <section className="wholesale section" id="wholesale"><div className="container wholesale-layout"><div className="wholesale-copy"><div className="eyebrow"><span/> WHOLESALE PARTNERSHIPS</div><h2>Are you a retailer<br/>or <em>bulk buyer?</em></h2><p>Tell us what your business needs. Request collection details, product availability, minimum order requirements and wholesale pricing.</p>
        <ul className="check-list"><li><CheckCircle2/> Wholesale catalogue on request</li><li><CheckCircle2/> Enquiries for bulk quantities</li><li><CheckCircle2/> Product and stock discussions</li><li><CheckCircle2/> Domestic and export enquiries</li></ul>
        <a className="whatsapp-link" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19}/> Start a WhatsApp Enquiry <ArrowUpRight size={16}/></a>
      </div><div className="enquiry-card"><div className="form-heading"><span className="form-icon"><Send size={19}/></span><div><h3>Wholesale Enquiry</h3><p>Share your business requirements</p></div></div>
        <form onSubmit={submit}><div className="form-row"><label>Your Name<input required value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Full name"/></label><label>Business Name<input value={form.business} onChange={e=>update('business',e.target.value)} placeholder="Shop / company"/></label></div>
          <div className="form-row"><label>Phone / WhatsApp<input required type="tel" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="Contact number"/></label><label>Email<input type="email" value={form.email} onChange={e=>update('email',e.target.value)} placeholder="Business email"/></label></div>
          <div className="form-row"><label>City / Country<input value={form.city} onChange={e=>update('city',e.target.value)} placeholder="Your location"/></label><label>Estimated Quantity<select value={form.quantity} onChange={e=>update('quantity',e.target.value)}><option value="">Select quantity</option><option>1–10 pieces</option><option>11–25 pieces</option><option>26–50 pieces</option><option>51–100 pieces</option><option>100+ pieces</option><option>Discuss with team</option></select></label></div>
          <label>Interested In<select value={form.interest} onChange={e=>update('interest',e.target.value)}><option>Banarasi Sarees</option><option>Silk Collections</option><option>Zari Collections</option><option>Bridal Collections</option><option>Custom / Bulk Requirement</option><option>Other</option></select></label>
          <label>Your Requirement<textarea rows="3" value={form.message} onChange={e=>update('message',e.target.value)} placeholder="Mention styles, quantity or product codes"/></label>
          <button className="btn btn-maroon submit-btn" type="submit">Send Enquiry on WhatsApp <ArrowRight size={16}/></button><small className="form-disclaimer">This form opens WhatsApp with your enquiry details. Add your official business number before launch.</small>
        </form>
      </div></div></section>

      <section className="faq-section"><div className="container faq-layout"><div><div className="eyebrow"><span/> QUICK ANSWERS</div><h2>Wholesale <em>FAQs</em></h2><p>Have a different question? Send us a message and our team can help.</p><a className="text-link" href="#contact">Contact Kashi <ArrowRight size={16}/></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${faqOpen===i?'faq-active':''}`} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><ChevronDown size={18}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="container contact-inner"><div><div className="eyebrow light"><span/> LET'S CONNECT</div><h2>Let's build a<br/><em>lasting partnership.</em></h2><p>For wholesale enquiries, catalogue requests or business conversations, reach out to Kashi Loom Saree.</p></div>
        <div className="contact-details"><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle/><span><small>WHATSAPP ENQUIRIES</small><b>Start a conversation</b></span><ArrowUpRight/></a><a href="mailto:YOUR-EMAIL@example.com"><Mail/><span><small>BUSINESS EMAIL</small><b>YOUR-EMAIL@example.com</b></span><ArrowUpRight/></a><div><MapPin/><span><small>BUSINESS LOCATION</small><b>Varanasi, Uttar Pradesh, India</b></span></div><div><Phone/><span><small>PHONE</small><b>Add your official business number</b></span></div></div>
      </div></section>
      </>}
    </main>
    <footer className="footer"><div className="container footer-main"><div><Logo/><p>Banarasi saree collections, manufacturing information and wholesale enquiries from Kashi Loom Saree.</p></div><div><b>Explore</b><a href="#collections">Collections</a><a href="#products">Product Lookbook</a><a href="#manufacturing">Manufacturing</a></div><div><b>Trade</b><a href="#wholesale">Wholesale Enquiry</a><a href="#wholesale">Bulk Orders</a><a href="#contact">Contact Us</a></div><div><b>Connect</b><a href="#contact"><Instagram size={16}/> Add Instagram link</a><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a><span className="footer-note">Add official social profiles</span></div></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Kashi Loom Saree. All rights reserved.</span><span>Original brand presentation • Kashi Loom Saree</span></div>
    </footer>
  </>;
}


function ProductDetail({ product, activeImage, setActiveImage, zoom, setZoom, handleZoomMove, quantity, setQuantity, onBack, onEnquire }) {
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const currentImage = gallery[activeImage] || product.image;
  const [saved, setSaved] = useState(false);
  const next = () => setActiveImage((activeImage + 1) % gallery.length);
  const prev = () => setActiveImage((activeImage - 1 + gallery.length) % gallery.length);
  return <section className="product-detail-page">
    <div className="container">
      <div className="detail-breadcrumb"><button onClick={onBack}>Home</button><span>/</span><button onClick={onBack}>Catalogue</button><span>/</span><b>{product.name}</b></div>
      <button className="back-catalogue" onClick={onBack}><ChevronLeft size={16}/> Back to collection</button>
      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-thumbs">{gallery.map((img,i)=><button key={img+i} className={activeImage===i?'thumb active-thumb':'thumb'} onClick={()=>setActiveImage(i)} aria-label={`Show product image ${i+1}`}><img src={img} alt={`${product.name} view ${i+1}`}/></button>)}</div>
          <div className="detail-main-image-wrap">
            <div className="detail-main-image" onMouseMove={handleZoomMove} onMouseEnter={()=>setZoom(z=>({...z,show:true}))} onMouseLeave={()=>setZoom(z=>({...z,show:false}))}>
              <img src={currentImage} alt={product.name}/>
              <span className="detail-code">{product.code}</span>
              <button className="gallery-arrow left" onClick={prev} aria-label="Previous image"><ChevronLeft/></button>
              <button className="gallery-arrow right" onClick={next} aria-label="Next image"><ChevronRight/></button>
              <span className="zoom-hint"><ZoomIn size={15}/> Hover to zoom</span>
            </div>
            {zoom.show && <div className="zoom-preview" style={{backgroundImage:`url(${currentImage})`,backgroundPosition:`${zoom.x}% ${zoom.y}%`}} aria-label="Magnified product detail"/>}
            <div className="gallery-count">{activeImage+1} / {gallery.length}</div>
          </div>
        </div>
        <div className="detail-info">
          <div className="detail-kicker">KASHI LOOM SAREE · WHOLESALE CATALOGUE</div>
          <div className="detail-title-row"><h1>{product.name}</h1><button className={saved?'save-product saved':'save-product'} onClick={()=>setSaved(!saved)} aria-label="Save product"><Heart fill={saved?'currentColor':'none'}/></button></div>
          <div className="detail-badges"><span>CODE: {product.code}</span><span className="availability"><i/> Enquire for availability</span></div>
          <div className="trade-price-cards"><div><small>SINGLE PIECE ENQUIRY</small><strong>Request Price <em>/ pc</em></strong><span>Ask our team for current pricing</span></div><div className="highlight-price"><small>BULK / WHOLESALE</small><strong>Trade Quote</strong><span>MOQ and slab pricing on request</span></div></div>
          <div className="detail-delivery"><p><BadgeCheck size={17}/> Product specifications confirmed before order</p><p><Truck size={17}/> Dispatch timeline shared with quotation</p><p><ShieldCheck size={17}/> Wholesale support for business buyers</p></div>
          <div className="detail-specs"><div className="spec-head"><h3>Product Details</h3><span>Product information</span></div><dl><div><dt>Fabric</dt><dd>{product.fabric}</dd></div><div><dt>Colour</dt><dd>{product.colour}</dd></div><div><dt>Weave / Work</dt><dd>{product.weave}</dd></div><div><dt>Collection</dt><dd>{product.type}</dd></div><div><dt>Origin</dt><dd>{product.origin}</dd></div><div><dt>Product Code</dt><dd>{product.code}</dd></div></dl></div>
          <div className="detail-quantity"><label htmlFor="detail-qty">Enquiry quantity</label><div className="qty-control"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))} aria-label="Decrease quantity">−</button><input id="detail-qty" type="number" min="1" value={quantity} onChange={e=>setQuantity(Math.max(1,Number(e.target.value)||1))}/><button onClick={()=>setQuantity(q=>q+1)} aria-label="Increase quantity">+</button></div></div>
          <div className="detail-actions"><button className="btn btn-maroon" onClick={onEnquire}><MessageCircle size={17}/> Enquire on WhatsApp</button><button className="btn detail-outline" onClick={onEnquire}><BagIcon size={17}/> Request Bulk Quote</button></div>
          <p className="detail-note">Prices, stock, fabric composition and minimum order quantities are confirmed directly by our team. Product photos shown are illustrative placeholders until replaced with your actual catalogue photography.</p>
        </div>
      </div>
      <div className="detail-bottom-note"><Factory/><div><b>Interested in more designs?</b><span>Return to the catalogue to explore other Kashi Loom Saree collections.</span></div><button onClick={onBack}>Explore more products <ArrowRight size={15}/></button></div>
    </div>
  </section>;
}

createRoot(document.getElementById('root')).render(<App/>);

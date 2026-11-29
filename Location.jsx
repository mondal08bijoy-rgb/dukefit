import { images, site } from "../data/site";
import ImageReveal from "../components/ImageReveal";
import Button from "../components/Button";

export default function Location() {
  return <div className="page location-page">
    <div className="page-hero"><div className="eyebrow">07 / FIND US</div><h1>COME<br/><span>INSIDE.</span></h1><p>A focused training environment in {site.location}.</p></div>
    <section className="section location-grid"><ImageReveal src={images.gymInterior01} alt="Duke gym interior" className="location-main"/><div className="location-copy"><div className="eyebrow">DUKE FITNESS CLUB</div><h2>{site.location}</h2><p>{site.hours}</p><p>Use this section for the final verified street address and directions before launch.</p><Button to="/contact">CONTACT DUKE</Button></div></section>
    <section className="map-placeholder"><div><div className="eyebrow">MAP INTEGRATION READY</div><h2>YOUR MAP<br/><span>GOES HERE.</span></h2><p>Connect Google Maps or another provider once the final business address is confirmed.</p></div></section>
    <section className="section location-gallery"><ImageReveal src={images.gymInterior02} alt="Duke gym interior two" /><ImageReveal src={images.gymInterior03} alt="Duke gym interior three" /></section>
  </div>;
}

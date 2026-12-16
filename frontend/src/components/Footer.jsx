import "./Footer.css";
function Footer()
{
    const currentYear=new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <h3 className="footer-logo">✈️ Voyara</h3>
                     <p className="footer-tagline">
            Curating unforgettable travel discoveries, immersive stays, and seamless trip planning worldwide.
                     </p>
                </div>
            <div className="footer-column">
                <h4>Explore</h4>
            <ul>
            <li><a href="/explore">Top Destinations</a></li>
            <li><a href="/experiences">Hidden Gems</a></li>
            <li><a href="/trips">Trip Planner</a></li>
            </ul>
            </div>
         <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/press">Press</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="/help">Help Center</a></li>
            <li><a href="/safety">Safety Guidelines</a></li>
            <li><a href="/contact">Contact Support</a></li>
          </ul>
        </div>                  
            </div>
        <div className="footer-bottom">
        <p>© {currentYear} Voyara Inc. All rights reserved.</p>
        </div>
        </footer>
    );
}
export default Footer;
import React from 'react'
import "../assets/css/Sitefooter.css"
function Sitefooter() {
  return (
    <footer class="site-footer">



<div class="footer-wrapper">

    {/* <!-- About Column --> */}
    <div class="footer-column">
        <div class="footer-title">About Us</div>
        <p class="footer-text">
            We provide latest job notifications, internships, admit cards, exam alerts, 
            and results to help students and job seekers stay updated.
        </p>

        <div class="social-icons">
            <img src="https://img.icons8.com/ios-filled/50/000000/facebook-f.png"/>
            <img src="https://img.icons8.com/ios-filled/50/000000/instagram-new.png"/>
            <img src="https://img.icons8.com/ios-filled/50/000000/linkedin.png"/>
            <img src="https://img.icons8.com/ios-filled/50/000000/youtube-play.png"/>
        </div>
    </div>

    {/* <!-- Quick Links --> */}
    <div class="footer-column">
        <div class="footer-title">Quick Links</div>
        <ul class="footer-links">
            <li><a href="#">Latest Jobs</a></li>
            <li><a href="#">Internships</a></li>
            <li><a href="#">Admit Cards</a></li>
            <li><a href="#">Exam Results</a></li>
            <li><a href="#">Government Jobs</a></li>
            <li><a href="#">Private Jobs</a></li>
        </ul>
    </div>

    {/* <!-- Support --> */}
    <div class="footer-column">
        <div class="footer-title">Support</div>
        <ul class="footer-links">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
            <li><a href="#">Refund Policy</a></li>
        </ul>
    </div>

    {/* <!-- Download App --> */}
    <div class="footer-column">
        <div class="footer-title">Download Our App</div>

        <div class="download-apps">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"/>
            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"/>
        </div>
    </div>

</div>

<div class="footer-bottom">
    © 2025 JobYaari — All Rights Reserved.
</div>




</footer>
  )
}
import "../assets/css/Sitefooter.css"
export default Sitefooter

import React from 'react'
import "../assets/css/Jobtalkblog.css"
function Jobtalkblog() {
  return (
    <div class="jobtalk-blog-section">



{/* <!-- Section Title --> */}
<div class="jobtalk-title">LATEST FROM JOBTALK</div>
<div class="jobtalk-subtitle">Top Recruiters. Latest job news. Career guides to help you succeed.</div>

{/* <!-- Slider Wrapper --> */}
<div class="jobtalk-slider-wrapper">

    {/* <!-- Left Arrow --> */}
    <div class="arrow-btn arrow-left" onclick="document.querySelector('.jobtalk-slider').scrollBy({left:-300,behavior:'smooth'})">
        ❮
    </div>

    {/* <!-- Slider --> */}
    <div class="jobtalk-slider">

        {/* <!-- CARD 1 --> */}
        <div class="job-card">
            <img src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg"/>
            <div class="job-card-content">
                <div class="job-title-text">How AI Is Transforming the Hiring Process</div>
                <div class="job-meta-row">
                    <span>JobTalk Team</span>
                    <span>Nov 14, 2025</span>
                </div>
            </div>
        </div>

        {/* <!-- CARD 2 --> */}
        <div class="job-card">
            <img src="https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg"/>
            <div class="job-card-content">
                <div class="job-title-text">Top Skills Companies Want in 2025</div>
                <div class="job-meta-row">
                    <span>JobTalk Team</span>
                    <span>Nov 06, 2025</span>
                </div>
            </div>
        </div>

        {/* <!-- CARD 3 --> */}
        <div class="job-card">
            <img src="https://images.pexels.com/photos/3182755/pexels-photo-3182755.jpeg"/>
            <div class="job-card-content">
                <div class="job-title-text">How to Make Your Resume Stand Out</div>
                <div class="job-meta-row">
                    <span>JobTalk Team</span>
                    <span>Oct 29, 2025</span>
                </div>
            </div>
        </div>

        {/* <!-- CARD 4 --> */}
        <div class="job-card">
            <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"/>
            <div class="job-card-content">
                <div class="job-title-text">Best Government Jobs to Apply This Month</div>
                <div class="job-meta-row">
                    <span>JobTalk Team</span>
                    <span>Oct 22, 2025</span>
                </div>
            </div>
        </div>

    </div>

    {/* <!-- Right Arrow --> */}
    <div class="arrow-btn arrow-right" onclick="document.querySelector('.jobtalk-slider').scrollBy({left:300,behavior:'smooth'})">
        ❯
    </div>

</div>

</div>

  )
}
import "../assets/css/Jobtalkblog.css"
export default Jobtalkblog

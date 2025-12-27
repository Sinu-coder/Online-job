import React from 'react'
import "../assets/css/Hotjobcard.css"
import int from "../assets/images/int.png"
import iit from "../assets/images/iit.png"
import upsc from "../assets/images/upsc.png"
import gail from "../assets/images/gail.png"
function Hotjobcard() {
  return (
    <div class="hot-job-cards">

    {/* <!-- Card 1 --> */}
    <div class="hot-card">
        <span class="job-tag">Project Assistant / Associate</span>

        <div class="job-top">
            <div class="job-logo">
                <img src={int} alt="int" className='img-fluid' />
            </div>
            <div class="job-company">
                Indian Institute<br/>Of Science<br/>Bangalore (IISC)
            </div>
        </div>

        <div class="job-detail">💰 Check Notification</div>
        <div class="job-detail">🎓 B.E / B.Tech</div>
        <div class="job-detail">📍 Karnataka</div>

        <div class="tag-box">
            <span class="tag">Mechanical</span>
            <span class="tag">Aerospace</span>
        </div>

        <div class="job-footer">
            <span>Last Date: 31-12-2025</span>
            <span>Posted: 03-12-2025</span>
        </div>
    </div>

    {/* <!-- Card 2 --> */}
    <div class="hot-card">
        <span class="job-tag">Research Associate</span>

        <div class="job-top">
            <div class="job-logo">
                 <img src={iit} alt="iit" className='img-fluid' />
            </div>
            <div class="job-company">IIT Roorkee</div>
        </div>

        <div class="job-detail">💰 75,000</div>
        <div class="job-detail">🎓 B.E / B.Tech</div>
        <div class="job-detail">📍 Uttarakhand</div>

        <div class="tag-box">
            <span class="tag">Computer Science</span>
            <span class="tag">IT</span>
        </div>

        <div class="job-footer">
            <span>Last Date: 15-12-2025</span>
            <span>Posted: 03-12-2025</span>
        </div>
    </div>

    {/* <!-- Card 3 --> */}
    <div class="hot-card">
        <span class="job-tag">Deputy Secretary (IT)</span>

        <div class="job-top">
            <div class="job-logo">
                <img src={upsc} alt="upsc" className='img-fluid' />
            </div>
            <div class="job-company">UPPSC</div>
        </div>

        <div class="job-detail">💰 15,600 – 39,100</div>
        <div class="job-detail">🎓 B.E / B.Tech</div>
        <div class="job-detail">📍 Uttar Pradesh</div>

        <div class="tag-box">
            <span class="tag">Computer Science</span>
            <span class="tag">IT</span>
        </div>

        <div class="job-footer">
            <span>Last Date: 22-12-2025</span>
            <span>Posted: 02-12-2025</span>
        </div>
    </div>

    {/* <!-- Card 4 --> */}
    <div class="hot-card">
        <span class="job-tag">Senior Officer / Engineer</span>

        <div class="job-top">
            <div class="job-logo">
                <img src={gail} alt="gail" className='img-fluid' />
            </div>
            <div class="job-company">GAIL India</div>
        </div>

        <div class="job-detail">💰 60,000 – 1,80,000</div>
        <div class="job-detail">🎓 B.E / B.Tech</div>
        <div class="job-detail">📍 All India</div>

        <div class="tag-box">
            <span class="tag">Civil</span>
            <span class="tag">Computer Science</span>
            <span class="tag">IT</span>
        </div>

        <div class="job-footer">
            <span>Last Date: 23-12-2025</span>
            <span>Posted: 30-11-2025</span>
        </div>
    </div>

</div>
  )
}

export default Hotjobcard

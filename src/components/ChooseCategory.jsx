import React from 'react'
import "../assets/css/ChooseCategory.css"
import school from "../assets/images/10th.png"
import agri from "../assets/images/agriculture.png"
export default function ChooseCategory() {
  return (
   <div class="category-section">


<h2 class="category-title">Choose Your Desire Category</h2>


{/* <!-- ===================== CATEGORY GRID (BLUE OUTLINE ICONS – 3 ROWS × 8) ===================== --> */}
<section class="small-category-section">



<div class="category-grid">

    {/* <!-- Row 1 --> */}
    <div class="category-box"><img src={school} /><p>10th</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/student-male.png"/><p>12th</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/toolbox.png"/><p>ITI</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/maintenance.png"/><p>Polytechnic</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/engineer.png"/><p>Engineering</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/paint-palette.png"/><p>Arts</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/test-tube.png"/><p>Science</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/shopping-cart.png"/><p>Commerce</p></div>

    {/* <!-- Row 2 --> */}
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/open-book.png"/><p>Education</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/pill.png"/><p>Pharmacy</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/nurse-female.png"/><p>Paramedical</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/management.png"/><p>Management</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/pet-commands-train.png"/><p>Veterinary</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/tooth.png"/><p>Dental</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/laptop.png"/><p>Computer</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/dna-helix.png"/><p>Medical</p></div>

    {/* <!-- Row 3 --> */}
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/restaurant.png"/><p>Hotel</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/law.png"/><p>Law</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/microphone.png"/><p>Mass Comm</p></div>
    <div class="category-box"><img src={agri}/><p>Agriculture</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/t-shirt.png"/><p>Design</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/city-buildings.png"/><p>Architecture</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/certificate.png"/><p>Any Degree</p></div>
    <div class="category-box"><img src="https://img.icons8.com/ios/50/1E73DA/more.png"/><p>Other</p></div>

</div>

</section>



{/* <!-- GRADUATE JOBS & INTERNSHIPS SECTION --> */}

    <section>
    <div class="internship-section">



<div class="internship-container">

    <div class="internship-title">GRADUATE JOBS</div>

    {/* <!-- Category Buttons --> */}
    <div class="category-buttons">
        <button class="active">B.Tech</button>
        <button>B.Sc</button>
        <button>B.Com</button>
        <button>B.A</button>
        <button>MBBS</button>
        <button>B.Pharma</button>
        <button>BBA</button>
        <button>Others</button>
    </div>

    {/* <!-- Internship Cards Slider --> */}
    <div class="internship-slider">

        {/* <!-- CARD 1 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Graphic Design</div>
            <div class="company">Greater Than Educational Technologies</div>

            <div class="info-row">📍 Hyderabad</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 2 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Campus Ambassador</div>
            <div class="company">Motilal Oswal Financial Services</div>

            <div class="info-row">📍 —</div>
            <div class="info-row">💰 Performance Based</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 3 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Car Expert</div>
            <div class="company">Cars24 Services Pvt. Ltd</div>

            <div class="info-row">📍 Haryana</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 4 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Car Expert</div>
            <div class="company">Cars24 Services Pvt. Ltd</div>

            <div class="info-row">📍 Uttar Pradesh</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

    </div>
</div></div></section>
<div>
<br/>
</div>
    {/* <!-- Post- GRADUATE JOBS & INTERNSHIPS SECTION --> */}
    <div class="internship-section">



<div class="internship-container">

    <div class="internship-title">POST-GRADUATE JOBS</div>

    {/* <!-- Category Buttons --> */}
    <div class="category-buttons">
        <button class="active">M.Tech</button>
        <button>MSC</button>
        <button>MA</button>
        <button>MCOM</button>
        <button>MBA/PGDM</button>
        <button>MD/MS/DNB</button>
        <button>Others</button>
    </div>

    {/* <!-- Internship Cards Slider --> */}
    <div class="internship-slider">

        {/* <!-- CARD 1 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Graphic Design</div>
            <div class="company">Greater Than Educational Technologies</div>

            <div class="info-row">📍 Hyderabad</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 2 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Campus Ambassador</div>
            <div class="company">Motilal Oswal Financial Services</div>

            <div class="info-row">📍 —</div>
            <div class="info-row">💰 Performance Based</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 3 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Car Expert</div>
            <div class="company">Cars24 Services Pvt. Ltd</div>

            <div class="info-row">📍 Haryana</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

        {/* <!-- CARD 4 --> */}
        <div class="internship-card">
            <span class="badge-hiring">📈 Actively hiring</span>
            <div class="job-title">Car Expert</div>
            <div class="company">Cars24 Services Pvt. Ltd</div>

            <div class="info-row">📍 Uttar Pradesh</div>
            <div class="info-row">💰 ₹ 15,000 - 20,000 /month</div>
            <div class="info-row">📅 3 Months</div>

            <span class="tag-type">JOB</span>

            <div class="view-details">View details →</div>
        </div>

    </div>
    </div>



    {/* <!-- Slider Controls --> */}
    <div class="slider-controls">
        <div class="arrow">←</div>

        <div class="slider-dots">
            <div class="dot active"></div>
            <div class="dot"></div>
            <div class="dot"></div>
        </div>

        <div class="arrow">→</div>
    </div>

</div>
</div>
  )
}

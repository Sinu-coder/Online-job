import React from 'react'
import "../assets/css/Joinbutton.css"
function Joinbutton() {
  return (
   <div class="join-buttons-section">


<div class="social-buttons">
    
    {/* <!-- WhatsApp Button --> */}
    <button class="btn-social btn-whatsapp">
        <img src="https://img.icons8.com/ios-filled/50/ffffff/whatsapp.png"/>
        Join Whatsapp
    </button>

    {/* <!-- Telegram Button --> */}
    <button class="btn-social btn-telegram">
        <img src="https://img.icons8.com/ios-filled/50/ffffff/telegram.png"/>
        Join Telegram
    </button>

</div>

</div>
  )
}

export default Joinbutton

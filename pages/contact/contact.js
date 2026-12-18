document.addEventListener("DOMContentLoaded",()=>{const e=[{ic:"phone",t:"Phone / WhatsApp",v:"+1 929-219-1182",s:"Available 24/7"},{ic:"mail",t:"Email",v:"officialquranmentor@gmail.com",s:"Reply within 24 hours"},{ic:"clock",t:"Working Hours",v:"24/7 Available",s:"All time zones"}];document.getElementById("main").innerHTML=`
<nav class="breadcrumbs container" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Contact</li></ol></nav>
${heroBanner("Contact","Quran Mentor","Get in touch with us for any questions.")}
<section class="section-padding" style="padding-left:1rem;padding-right:1rem"><div class="container"><div class="contact-grid">
  <div class="contact-info">${e.map(t=>`<div class="card contact-card"><div class="icon-box">${svgIcon(t.ic)}</div><div><h3>${t.t}</h3><p class="val">${t.v}</p><p class="sub">${t.s}</p></div></div>`).join("")}</div>
  <div class="card" style="padding:2rem"><h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem">Send us a <span class="gold-text">Message</span></h2>
    <form id="cform" onsubmit="handleContact(event)">
      <div class="form-grid"><div><label class="label">Full Name *</label><input type="text" name="name" class="input" required placeholder="Your name"></div><div><label class="label">Email *</label><input type="email" name="email" class="input" required placeholder="your@email.com"></div></div>
      <div class="form-grid" style="margin-top:1.5rem"><div><label class="label">Phone</label><input type="tel" name="phone" class="input" placeholder="+1 234 567 8900"></div><div><label class="label">Subject</label><select name="subject" class="input"><option>General Inquiry</option><option>Enrollment</option><option>Technical Support</option><option>Feedback</option></select></div></div>
      <div style="margin-top:1.5rem"><label class="label">Message *</label><textarea name="message" class="input" rows="5" required placeholder="Your message..." style="resize:none"></textarea></div>
      <button type="submit" class="btn-primary" style="width:100%;margin-top:1.5rem">${svgIcon("send")} Send Message</button>
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="display:none">
      <p id="cmsg" role="status" style="text-align:center;color:#34d399;margin-top:1rem;display:none">Message sent successfully!</p>
    </form>
  </div>
</div></div></section><article class="art-wrap"><h2>How we can help</h2>
<ul><li>Questions about our courses and which one suits you</li><li>Plans, prices and payment methods</li><li>Scheduling classes in your time zone</li><li>Booking your <a href="/free-trial">free trial classes</a></li><li>Help with Zoom or other technical questions</li></ul>
<h2>Before you message us</h2>
<p>To help us reply quickly, please tell us your country and time zone, whether the student is a child or an adult, what you would like to learn (reading, Tajweed, Hifz or something else) and which times suit you. If you prefer a female teacher, let us know.</p>
<h2>Quick answers</h2>
<p>Many questions are answered on our <a href="/faq">FAQ page</a>. You can see what each plan includes on the <a href="/pricing">pricing page</a>, or read about <a href="/why-choose-us">why families choose Quran Mentor</a>. We reply to messages within 24 hours.</p>
<h2>Support across time zones</h2>
<p>We teach students in many countries, and classes run 24/7 across all time zones. Message us on WhatsApp or by email, tell us where you live and the times that suit you, and we will suggest class times in your time zone. Our <a href="/blog/quran-class-schedule-usa-canada-europe">scheduling guide</a> explains how time zones and daylight saving changes affect your lessons.</p>

<h2>What happens after you contact us</h2>
<p>When you message us, here is what happens next. There is no commitment at any step, and you do not pay anything until you choose a plan after your 3 free trial classes.</p>
<ol><li><strong>We reply within 24 hours.</strong> Most messages get a reply sooner, but 24 hours is the longest you should wait. If you message on WhatsApp, that is usually the fastest way to reach us.</li>
<li><strong>We ask a few short questions.</strong> We will ask who the classes are for, what you would like to learn, which country and time zone you are in, and which times suit you. If you would like a female teacher, tell us at this stage.</li>
<li><strong>We suggest 3 free trial classes.</strong> We confirm a time in your time zone and tell you what you need: stable internet, a camera, a microphone and a quiet space. Classes run on Zoom.</li>
<li><strong>You meet your teacher.</strong> The trial classes are one to one, so the teacher can hear your reading, check your level and answer your questions.</li>
<li><strong>You choose a plan only if you want to continue.</strong> Plans are Basic $29 per month, Standard $49 per month and Premium $79 per month, and every paid plan comes with a 7-day money-back guarantee.</li></ol>
<h2>Our address</h2>
<p>Quran Mentor Online Academy is based at 8650 Bay Parkway, Apt E-7, Brooklyn, NY 11214. All classes are taught online on Zoom, so there is no in-person classroom to travel to. The address is our business base; lessons, trial classes and parent meetings all happen online.</p>
<h2>Ways to reach us</h2>
<p>The fastest way to reach us is WhatsApp on <a href="https://wa.me/19292191182">+1 929-219-1182</a>. You can also email <a href="mailto:officialquranmentor@gmail.com">officialquranmentor@gmail.com</a> or use the form on this page. Support is available 24/7 across all time zones, because our students live in many countries. When you write, tell us your country and time zone so we can suggest class times that fit your day. You can also ask about <a href="/courses">our courses</a>, <a href="/pricing">plans and pricing</a>, or <a href="/free-trial">booking 3 free trial classes</a>.</p>
<h2>Booking 3 free trial classes</h2>
<p>The free trial classes are the easiest way to start. Fill in the <a href="/free-trial">free trial form</a> and choose your time zone, tell us who the class is for and what you would like to learn, and we will confirm your class time. In the trial, the teacher listens to your reading or your child's reading, checks the level, and suggests where to start, whether that is Noorani Qaida, Tajweed, Hifz or another course. There is no commitment, and you can ask for a female teacher for the trial classes itself.</p>
</article>`});function handleContact(e){e.preventDefault(),submitForm(e.target,{formName:"Contact",eventName:"contact_submit",msgId:"cmsg",okText:"Message sent successfully!"})}

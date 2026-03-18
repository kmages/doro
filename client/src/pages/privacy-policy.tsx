import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import { useSEO } from "@/hooks/use-seo";
import { MapPin, Phone } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";

const DARK = "#252E29";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";

export default function PrivacyPolicy() {
  useSEO({
    title: "Privacy Policy | Doro Mind",
    description: "Read the Doro Mind Privacy Policy describing how we collect, use, and protect your personal information.",
  });

  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  return (
    <div className="min-h-screen font-sans" style={{ background: CREAM }}>
      <SiteHeader />

      {/* ── HERO BANNER ── */}
      <div className="pt-16">
        <div style={{ background: DARK }} className="py-14 px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-white">Privacy policy</h1>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-sm leading-relaxed" style={{ color: "#374151" }}>

        <p className="mb-6">
          This Privacy Policy describes how Doro Mind Inc. and our subsidiaries and affiliates ("Doro Mind," "we", "us" or "our") processes personal information that we collect through our digital or online properties or services that link to this Privacy Policy (including as applicable, our website, mobile application, social media pages, marketing activities, live events and other activities described in this Privacy Policy (collectively, the "Service")).
        </p>

        <p className="mb-8">
          Doro Mind may provide additional or supplemental privacy policies to individuals for specific products or services that we offer at the time we collect personal information. For example, if you are a patient seeking treatment, your information may be subject to the Health Insurance Portability and Accountability Act of 1996, as amended by the Health Information, Technology for Economic and Clinical Health Act, and the rules and regulations promulgated thereunder ("HIPAA") and outside the scope if this Privacy Policy.
        </p>

        {/* Personal information we collect */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}>Personal information we collect</h2>

        <p className="mb-4"><strong>Information you provide to us.</strong> Personal information you may provide to us through the Service or otherwise includes:</p>

        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li><strong>Contact data</strong>, such as your first and last name, salutation, email address, billing and mailing addresses, professional title and company name, and phone number.</li>
          <li><strong>Demographic data</strong>, such as your city, state, country of residence, postal code, and age.</li>
          <li><strong>Medical provider data</strong>, including name and contact information for your current medical providers.</li>
          <li><strong>Insurance coverage data,</strong> including your insurance carrier and general policy information.</li>
          <li><strong>Profile data,</strong> such as the username and password that you may set to establish an online account on the Service, date of birth, biographical details, photograph or picture, links to your profiles on social networks, interests, preferences, and any other information that you add to your account profile.</li>
          <li><strong>Communications data</strong> based on our exchanges with you, including when you contact us through the Service, social media, or otherwise.</li>
          <li><strong>Transactional data,</strong> such as information relating to or needed to complete your orders on or through the Service, including order numbers and transaction history.</li>
          <li><strong>Marketing data,</strong> such as your preferences for receiving our marketing communications and details about your engagement with them.</li>
          <li><strong>Relationship data,</strong> such as familial or other relationship to third parties whose personal information you may provide to us.</li>
          <li><strong>Questionnaire responses,</strong> such as your concerns, thoughts, feelings, and other information responsive to questions and other Doro Mind prompts as part of the Service.</li>
          <li><strong>Payment data</strong> needed to complete transactions, including payment card information.</li>
          <li><strong>Other data</strong> not specifically listed here, which we will use as described in this Privacy Policy or as otherwise disclosed at the time of collection.</li>
        </ul>

        <p className="mb-4"><strong>Third-party sources.</strong> We may combine personal information we receive from you with personal information we obtain from other sources, such as:</p>

        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li><strong>Public sources,</strong> such as government agencies, public records, social media platforms, and other publicly available sources.</li>
          <li><strong>Private sources,</strong> such as data providers, social media platforms and data licensors.</li>
          <li><strong>Marketing partners,</strong> such as joint marketing partners and event co-sponsors.</li>
          <li><strong>Third-party services,</strong> such as social media services, that you use to log into, or otherwise link to, your Service account. This data may include your username, profile picture and other information associated with your account on that third-party service that is made available to us based on your account settings on that service (such as Google) that you use to log into, or otherwise link to, your Service account. This data may include your Google username, profile picture and other information associated with your Google account on that third-party service that is made available to us based on your account settings on that service. Our use and disclosure of information received from Google's APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline" style={{ color: ORANGE }}>Google API Services User Data Policy</a>, including the Limited Use requirements.</li>
        </ul>

        <p className="mb-4"><strong>Automatic data collection.</strong> We, our service providers, and our business partners may automatically log information about you, your computer or mobile device, and your interaction over time with the Service, our communications and other online services, such as:</p>

        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li><strong>Device data,</strong> such as your computer or mobile device's operating system type and version, manufacturer and model, browser type, screen resolution, RAM and disk size, CPU usage, device type (e.g., phone, tablet), IP address, unique identifiers, language settings, mobile device carrier, radio/network information (e.g., Wi-Fi, LTE, 3G), and general location information such as city, state or geographic area.</li>
          <li><strong>Online activity data,</strong> such as pages or screens you viewed, how long you spent on a page or screen, the website you visited before browsing to the Service, navigation paths between pages or screens, information about your activity on a page or screen, access times and duration of access, and whether you have opened our emails or clicked links within them.</li>
          <li><strong>Communication interaction data</strong> such as your interactions with our email, text or other communications (e.g., whether you open and/or forward emails) – we may do this through use of pixel tags (which are also known as clear GIFs), which may be embedded invisibly in our emails.</li>
        </ul>

        <p className="mb-4"><strong>Cookies and similar technologies.</strong> Some of the automatic collection described above is facilitated by the following technologies:</p>

        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li><strong>Cookies,</strong> which are small text files that websites store on user devices and that allow web servers to record users' web browsing activities and remember their submissions, preferences, and login status as they navigate a site. Cookies used on our sites include both "session cookies" that are deleted when a session ends, "persistent cookies" that remain longer, "first party" cookies that we place and "third party" cookies that our third-party business partners and service providers place.</li>
          <li><strong>Local storage technologies,</strong> like HTML5, that provide cookie-equivalent functionality but can store larger amounts of data on your device outside of your browser in connection with specific applications.</li>
          <li><strong>Web beacons,</strong> also known as pixel tags or clear GIFs, which are used to demonstrate that a webpage or email was accessed or opened, or that certain content was viewed or clicked.</li>
        </ul>

        <p className="mb-10"><strong>Data about others.</strong> We offer services that may allow users invite their friends, family members, or others contacts to use the Service, and we may collect contact details about these individuals so we can deliver their invitations. Please do not share contact information for any other person with us unless you have their permission to do so.</p>

        <hr className="border-gray-200 mb-10" />

        {/* How we use your personal information */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>How we use your personal information</strong></h2>

        <p className="mb-4">We may use your personal information for the following purposes or as otherwise described at the time of collection:</p>

        <p className="mb-3"><strong>Service delivery and operations.</strong> We may use your personal information to:</p>
        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li>provide, operate and improve the Service and our business;</li>
          <li>personalize the service, including remembering the devices from which you have previously logged in and remembering your selections and preferences as you navigate the Service;</li>
          <li>establish and maintain your user profile on the Service;</li>
          <li>facilitate your invitations to contacts who you want to invite to join the Service;</li>
          <li>facilitate social features of the Service, such as by providing chat or messaging functionality;</li>
          <li>enable security features of the Service, such as by sending you security codes via email or SMS, and remembering devices from which you have previously logged in;</li>
          <li>communicate with you about the Service, including by sending Service-related announcements, updates, security alerts, and support and administrative messages;</li>
          <li>communicate with you about events or contests in which you participate;</li>
          <li>understand your needs and interests, and personalize your experience with the Service and our communications; and</li>
          <li>provide support for the Service, and respond to your requests, questions and feedback.</li>
        </ul>

        <p className="mb-4"><strong>Third-party sources.</strong> We may combine personal information we receive from you with personal information we obtain from other sources, such as:</p>
        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li><strong>Public sources,</strong> such as government agencies, public records, social media platforms, and other publicly available sources.</li>
          <li><strong>Private sources,</strong> such as data providers, social media platforms and data licensors.</li>
          <li><strong>Marketing partners,</strong> such as joint marketing partners and event co-sponsors.</li>
          <li><strong>Third-party services,</strong> such as social media services, that you use to log into, or otherwise link to, your Service account. This data may include your username, profile picture and other information associated with your account on that third-party service that is made available to us based on your account settings on that service (such as Google) that you use to log into, or otherwise link to, your Service account. This data may include your Google username, profile picture and other information associated with your Google account on that third-party service that is made available to us based on your account settings on that service. Our use and disclosure of information received from Google's APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline" style={{ color: ORANGE }}>Google API Services User Data Policy</a>, including the Limited Use requirements.</li>
        </ul>

        <p className="mb-4"><strong>Research and development.</strong> We may use your personal information for research and development purposes, including to analyze and improve the Service and our business and to develop new products and services.</p>

        <p className="mb-3"><strong>Marketing.</strong> We and our service providers may collect and use your personal information for marketing purposes, including:</p>
        <ul className="list-disc ml-6 mb-6 space-y-3">
          <li><strong>Direct marketing.</strong> We may send you direct marketing communications and may personalize these messages based on your needs and interests. You may opt-out of our marketing communications as described in the Opt-out of marketing section below.</li>
          <li><strong>Interest-based advertising.</strong> Our third-party advertising partners may use cookies and similar technologies to collect information about your interaction (including the data described in the automatic data collection section above) with the Service, our communications and other online services over time, and use that information to serve online ads that they think will interest you. This is called interest-based advertising. We may also share information about our users with these companies to facilitate interest-based advertising to those or similar users on other online platforms. See the Opt-out of marketing section below.</li>
          <li><strong>Testimonials.</strong> We may use your feedback to post comments about your experience with any Service on the website, in our marketing and promotional materials.</li>
        </ul>

        <p className="mb-4"><strong>Service improvement and analytics.</strong> We may use your personal information to analyze your usage of the Service, improve the Service, improve the rest of our business, help us understand user activity on the Service, including which pages are most and least visited and how visitors move around the Service, as well as user interactions with our emails, and to develop new products and services.</p>

        <p className="mb-3"><strong>Compliance and protection.</strong> We may use your personal information to:</p>
        <ul className="list-disc ml-6 mb-6 space-y-2">
          <li>comply with applicable laws, lawful requests, and legal process, such as to respond to subpoenas, investigations or requests from government authorities;</li>
          <li>protect our, your or others' rights, privacy, safety or property (including by making and defending legal claims);</li>
          <li>audit our internal processes for compliance with legal and contractual requirements or our internal policies;</li>
          <li>enforce the terms and conditions that govern the Service; and</li>
          <li>prevent, identify, investigate and deter fraudulent, harmful, unauthorized, unethical or illegal activity, including cyberattacks and identity theft.</li>
        </ul>

        <p className="mb-4"><strong>Data about others.</strong> We offer services that may allow users invite their friends, family members, or others contacts to use the Service, and we may collect contact details about these individuals so we can deliver their invitations. Please do not share contact information for any other person with us unless you have their permission to do so.</p>

        <p className="mb-4"><strong>To create aggregated, de-identified and/or anonymized data.</strong> We may create aggregated, de-identified and/or anonymized data from your personal information and other individuals whose personal information we collect. We make personal information into de-identified and/or anonymized data by removing information that makes the data identifiable to you. We may use this aggregated, de-identified and/or anonymized data and share it with third parties for our lawful business purposes, including to analyze and improve the Service and promote our business.</p>

        <p className="mb-3"><strong>Cookies and similar technologies.</strong> In addition to the other uses included in this section, we may use the Cookies and similar technologies described above for the following purposes:</p>
        <ul className="list-disc ml-6 mb-10 space-y-2">
          <li><strong>Technical operation</strong>. To allow the technical operation of the Service, such as by remembering your selections and preferences as you navigate the site, and whether you are logged in when you visit password protected areas of the Service.</li>
          <li><strong>Functionality</strong>. To enhance the performance and functionality of our services.</li>
          <li><strong>Advertising.</strong> To help our third-party advertising partners collect information about how you use the Service and other online services over time, which they use to show you ads on other online services they believe will interest you and measure how the ads perform.</li>
          <li><strong>Analytics.</strong> To help us understand user activity on the Service, including which pages are most and least visited and how visitors move around the Service, as well as user interactions with our emails. For example, we use Google Analytics for this purpose. You can learn more about Google Analytics and how to prevent the use of Google Analytics relating to your use of our sites here: <a href="https://tools.google.com/dlpage/gaoptout?hl=en" className="underline" style={{ color: ORANGE }}>https://tools.google.com/dlpage/gaoptout?hl=en</a>.</li>
        </ul>

        <hr className="border-gray-200 mb-10" />

        {/* How we share your personal information */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>How we share your personal information</strong></h2>

        <p className="mb-4">We may share your personal information with the following parties and as otherwise described in this Privacy Policy, in other applicable notices, or at the time of collection:</p>

        <p className="mb-4"><strong>Affiliates.</strong> Our corporate parent, subsidiaries, and affiliates.</p>

        <p className="mb-4"><strong>Service providers.</strong> Third parties that provide services on our behalf or help us operate the Service or our business (such as hosting, information technology, customer support, email delivery, marketing, consumer research and website analytics).</p>

        <p className="mb-4"><strong>Payment processors.</strong> Any payment card information you use to make a purchase on the Service is collected and processed directly by our payment processors, such as Stripe. Stripe may use your payment data in accordance with its privacy policy, <a href="https://stripe.com/privacy" className="underline" style={{ color: ORANGE }}>https://stripe.com/privacy</a>.</p>

        <p className="mb-4"><strong>Advertising partners.</strong> Third-party advertising companies for the interest-based advertising purposes described above.</p>

        <p className="mb-4"><strong>Third parties designated by you.</strong> We may share your personal information with third parties where you have instructed us or provided your consent to do so. For example, we may share your personal information with family members or other relevant supporters.</p>

        <p className="mb-4"><strong>Business and marketing partners.</strong> Third parties with whom we co-sponsor events or promotions, with whom we jointly offer products or services, or whose products or services may be of interest to you.</p>

        <p className="mb-4"><strong>Professional advisors.</strong> Professional advisors, such as lawyers, auditors, bankers and insurers, where necessary in the course of the professional services that they render to us.</p>

        <p className="mb-4"><strong>Authorities and others.</strong> Law enforcement, government authorities, and private parties, as we believe in good faith to be necessary or appropriate for the Compliance and protection purposes described above.</p>

        <p className="mb-10"><strong>Business transferees.</strong> We may disclose personal information in the context of actual or prospective business transactions (<em>e.g.,</em> investments in Doro Mind, financing of Doro Mind, public stock offerings, or the sale, transfer or merger of all or part of our business, assets or shares), for example, we may need to share certain personal information with prospective counterparties and their advisers. We may also disclose your personal information to an acquirer, successor, or assignee of Doro Mind as part of any merger, acquisition, sale of assets, or similar transaction, and/or in the event of an insolvency, bankruptcy, or receivership in which personal information is transferred to one or more third parties as one of our business assets.</p>

        <hr className="border-gray-200 mb-10" />

        {/* Your choices */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>Your choices</strong></h2>

        <p className="mb-4"><strong>Access or update your information.</strong> If you have registered for an account with us through the Service, you may review and update certain account information by logging into the account.</p>

        <p className="mb-4"><strong>Opt-out of communications.</strong> You may opt-out of marketing-related emails by following the opt-out or unsubscribe instructions at the bottom of the email, or by contacting us. Please note that if you choose to opt-out of marketing-related emails, you may continue to receive service-related and other non-marketing emails.</p>

        <p className="mb-4"><strong>Cookies.</strong> Most browsers let you remove or reject cookies. To do this, follow the instructions in your browser settings. Many browsers accept cookies by default until you change your settings. Please note that if you set your browser to disable cookies, the Service may not work properly. For more information about cookies, including how to see what cookies have been set on your browser and how to manage and delete them, visit <a href="http://www.allaboutcookies.org/" className="underline" style={{ color: ORANGE }}>www.allaboutcookies.org</a>. You can also configure your device to prevent images from loading to prevent web beacons from functioning.</p>

        <p className="mb-4"><strong>Blocking images/clear gifs:</strong> Most browsers and devices allow you to configure your device to prevent images from loading. To do this, follow the instructions in your particular browser or device settings.</p>

        <p className="mb-4"><strong>Mobile location data.</strong> You can disable our access to your device's precise geolocation in your mobile device settings.</p>

        <p className="mb-3"><strong>Advertising choices.</strong> You may be able to limit use of your information for interest-based advertising through the following settings/options/tools:</p>
        <ul className="list-disc ml-6 mb-6 space-y-3">
          <li><strong>Browser settings.</strong> Changing your internet web browser settings to block third-party cookies.</li>
          <li><strong>Privacy browsers/plug-ins.</strong> Using privacy browsers and/or ad-blocking browser plug-ins that let you block tracking technologies.</li>
          <li>
            <strong>Platform settings.</strong> Google and Facebook offer opt-out features that let you opt-out of use of your information for interest-based advertising. You may be able to exercise that option at the following websites:
            <br /><br />
            Google: <a href="https://adssettings.google.com/" className="underline" style={{ color: ORANGE }}>https://adssettings.google.com/</a>
            <br /><br />
            Facebook: <a href="https://www.facebook.com/about/ads" className="underline" style={{ color: ORANGE }}>https://www.facebook.com/about/ads</a>
          </li>
          <li>
            <strong>Ad industry tools.</strong> Opting out of interest-based ads from companies that participate in the following industry opt-out programs:
            <br /><br />
            Network Advertising Initiative: <a href="http://www.networkadvertising.org/managing/opt_out.asp" className="underline" style={{ color: ORANGE }}>http://www.networkadvertising.org/managing/opt_out.asp</a>
            <br /><br />
            Digital Advertising Alliance: optout.aboutads.info.
            <br /><br />
            AppChoices mobile app, available at <a href="https://www.youradchoices.com/appchoices" className="underline" style={{ color: ORANGE }}>https://www.youradchoices.com/appchoices</a>, which will allow you to opt-out of interest-based ads in mobile apps served by participating members of the Digital Advertising Alliance.
          </li>
          <li><strong>Mobile settings.</strong> Using your mobile device settings to limit use of the advertising ID associated with your mobile device for interest-based advertising purposes.</li>
        </ul>

        <p className="mb-4">You will need to apply these opt-out settings on each device and browser from which you wish to limit the use of your information for interest-based advertising purposes.</p>

        <p className="mb-4">We cannot offer any assurances as to whether the companies we work with participate in the opt-out programs described above.</p>

        <p className="mb-4"><strong>Do Not Track.</strong> Some Internet browsers may be configured to send "Do Not Track" signals to the online services that you visit. We currently do not respond to "Do Not Track" signals. To find out more about "Do Not Track," please visit <a href="http://www.allaboutdnt.com" className="underline" style={{ color: ORANGE }}>http://www.allaboutdnt.com</a>.</p>

        <p className="mb-4"><strong>Declining to provide information.</strong> We need to collect personal information to provide certain services. If you do not provide the information we identify as required or mandatory, we may not be able to provide those services.</p>

        <p className="mb-10"><strong>Delete your content or close your account.</strong> You can choose to delete certain content through your account. If you wish to request to close your account, please contact us.</p>

        <hr className="border-gray-200 mb-10" />

        {/* Other sites and services */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>Other sites and services</strong></h2>

        <p className="mb-10">The Service may contain links to websites, mobile applications, and other online services operated by third parties. In addition, our content may be integrated into web pages or other online services that are not associated with us. These links and integrations are not an endorsement of, or representation that we are affiliated with, any third party. We do not control websites, mobile applications or online services operated by third parties, and we are not responsible for their actions. We encourage you to read the privacy policies of the other websites, mobile applications and online services you use.</p>

        <hr className="border-gray-200 mb-10" />

        {/* Security */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>Security</strong></h2>

        <p className="mb-10">We employ a number of technical, organizational and physical safeguards designed to protect the personal information we collect. However, security risk is inherent in all internet and information technologies and we cannot guarantee the security of your personal information.</p>

        <hr className="border-gray-200 mb-10" />

        {/* International data transfer */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>International data transfer</strong></h2>

        <p className="mb-10">We are headquartered in the United States and may use service providers that operate in other countries. Your personal information may be transferred to the United States or other locations where privacy laws may not be as protective as those in your state, province, or country.</p>

        <hr className="border-gray-200 mb-10" />

        {/* Children */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>Children</strong></h2>

        <p className="mb-10">The Service is not intended for use by anyone under 18 years of age. If you are a parent or guardian of a child from whom you believe we have collected personal information in a manner prohibited by law, please contact us. If we learn that we have collected personal information through the Service from a child without the consent of the child's parent or guardian as required by law, we will comply with applicable legal requirements to delete the information.</p>

        <hr className="border-gray-200 mb-10" />

        {/* How to contact us */}
        <h2 className="text-xl font-semibold mb-5" style={{ color: DARK }}><strong>How to contact us</strong></h2>

        <p className="mb-2"><strong>Email</strong>: <a href="mailto:hello@doromind.com" className="underline" style={{ color: ORANGE }}>hello@doromind.com</a></p>
        <p className="mb-10"><strong>Mail</strong>: 418 Broadway, Suite #5249, Albany, NY 12207</p>

      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
                <span className="text-white font-bold text-lg tracking-wide">Doro Mind</span>
              </div>
              <div className="flex items-start gap-2 mb-2">
                <MapPin size={14} color="rgba(255,255,255,0.5)" className="mt-0.5 flex-shrink-0" />
                <p className="text-white/50 text-xs leading-relaxed">418 Broadway, #5249<br />Albany, NY 12207</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} color="rgba(255,255,255,0.5)" />
                <a href="tel:8885353676" className="text-white/50 text-xs hover:text-white/70">(888) 535-3676</a>
              </div>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Links</p>
              <ul className="space-y-2">
                {navLinks.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/60 text-sm hover:text-white transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Legal</p>
              <ul className="space-y-2">
                <li><a href="/terms-of-service" className="text-white/60 text-sm hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/privacy-policy" className="text-white/60 text-sm hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/waitlist" className="text-white/60 text-sm hover:text-white transition-colors">Waitlist</a></li>
                <li><a href="/member-portal-guide" className="text-white/60 text-sm hover:text-white transition-colors">Member Portal Guide</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Contact Us</p>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-white/40 block mb-1">Name *</label>
                    <input type="text" value={footerForm.name} onChange={e => setFooterForm({ ...footerForm, name: e.target.value })}
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 block mb-1">Email *</label>
                    <input type="email" value={footerForm.email} onChange={e => setFooterForm({ ...footerForm, email: e.target.value })}
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Phone *</label>
                  <input type="tel" value={footerForm.phone} onChange={e => setFooterForm({ ...footerForm, phone: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Message *</label>
                  <input type="text" value={footerForm.message} onChange={e => setFooterForm({ ...footerForm, message: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={footerForm.mailing} onChange={e => setFooterForm({ ...footerForm, mailing: e.target.checked })}
                    className="w-4 h-4" style={{ accentColor: ORANGE }} />
                  <span className="text-sm text-white/60">Join our mailing list</span>
                </label>
                <button className="px-6 py-2 rounded text-white text-sm font-semibold w-fit transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }}>
                  SEND
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-white/35 text-xs">2026 All Rights Reserved</p>
            <div className="flex gap-4">
              <a href="/privacy-policy" className="text-white/35 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="/terms-of-service" className="text-white/35 text-xs hover:text-white/60 transition-colors">Terms and Conditions</a>
              <span className="text-white/20">|</span>
              <a href="/waitlist" className="text-white/35 text-xs hover:text-white/60 transition-colors">Waitlist</a>
              <span className="text-white/20">|</span>
              <a href="/member-portal-guide" className="text-white/35 text-xs hover:text-white/60 transition-colors">Member Portal Guide</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

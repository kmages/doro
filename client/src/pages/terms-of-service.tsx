import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import { useSEO } from "@/hooks/use-seo";
import { MapPin, Phone } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";

export default function TermsOfService() {
  useSEO({
    title: "Terms of Service | Doro Mind",
    description: "Read the Doro Mind Terms of Service agreement governing use of our mental health platform and services.",
  });

  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  return (
    <div className="min-h-screen font-sans" style={{ background: CREAM }}>
      <SiteHeader />

      {/* ── HERO BANNER ── */}
      <div className="pt-16">
        <div style={{ background: DARK }} className="py-14 px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-white">Terms of Service</h1>
          <p className="text-white/50 text-sm mt-2">Last revised on <strong className="text-white/70">April 24th, 2024</strong>.</p>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-sm leading-relaxed" style={{ color: "#374151" }}>

        <p className="mb-6">
          Welcome to Doro Mind Inc. ("<strong>Doro Mind</strong>," "<strong>we</strong>," "<strong>us</strong>" or "<strong>our</strong>")! PLEASE READ THIS TERMS OF SERVICE AGREEMENT ("<strong>TERMS</strong>") CAREFULLY. THESE TERMS ARE A LEGAL CONTRACT BETWEEN YOU AND DORO MIND. These Terms govern your use, and Doro Mind's provision to you of any Doro Mind product or service that contains a link to these Terms, any mobile application offered by Doro Mind with a link to these Terms (collectively, the "<strong>App</strong>" or "<strong>Application</strong>"), and any content, information, services, features, or resources available or enabled thereon (collectively, the "<strong>Services</strong>"). You are accessing the Services as Member of the Services (each, as defined below).
        </p>
        <p className="mb-6">
          Your use of the Services may be subject to any additional terms, conditions, and policies that we separately post on the Services and any agreements that you have separately executed with Doro Mind ("<strong>Supplemental Terms</strong>") which are incorporated by reference into these Terms (together, the "<strong>Agreement</strong>"). To the extent there is any conflict between these Terms and any Supplemental Terms, the Supplemental Terms will control with respect to the Services or feature to which the Supplemental Terms relate.
        </p>

        <h2 className="text-base font-bold uppercase tracking-wide mt-10 mb-4" style={{ color: DARK }}>ACCEPTANCE</h2>
        <p className="mb-6 uppercase text-xs leading-relaxed">
          BY CREATING AN ACCOUNT AND INDICATING THAT YOU ACCEPT THESE TERMS, OR BY OTHERWISE ACCESSING OR USING THE SERVICES, OR ANY PORTION THEREOF, YOU ACKNOWLEDGE AND AGREE THAT: (i) YOU HAVE READ, UNDERSTAND, AND AGREE TO BE BOUND BY THE AGREEMENT; (ii) YOU ARE AT LEAST EIGHTEEN (18) YEARS OF AGE; AND (iii) YOU ARE NOT A PERSON OR ENTITY BARRED FROM USING THE SERVICES UNDER THE LAWS OF THE UNITED STATES, YOUR PLACE OF RESIDENCE OR ANY OTHER APPLICABLE JURISDICTION. YOU FURTHER REPRESENT AND WARRANT THAT YOU HAVE THE RIGHT, AUTHORITY, AND CAPACITY TO ENTER INTO THE AGREEMENT (ON BEHALF OF YOURSELF AND, AS APPLICABLE, THE ENTITY THAT YOU REPRESENT). IF THE INDIVIDUAL ENTERING INTO THE AGREEMENT OR OTHERWISE ACCESSING OR USING THE SERVICES IS DOING SO ON BEHALF OF, OR WITHIN HIS OR HER CAPACITY AS A REPRESENTATIVE, AGENT, OR EMPLOYEE OF AN ENTITY, SUCH INDIVIDUAL AND SUCH ENTITY AGREES THAT: (i) THE TERMS "<strong>YOU</strong>" AND "<strong>YOUR</strong>" AS USED HEREIN APPLY TO SUCH ENTITY AND SUCH INDIVIDUAL; AND (ii) THAT THE INDIVIDUAL ENTERING INTO THE AGREEMENT HAS THE POWER, RIGHT, AUTHORITY, AND CAPACITY TO ENTER INTO THE AGREEMENT ON BEHALF OF SUCH ENTITY. IF YOU DO NOT AGREE TO BE BOUND BY THE AGREEMENT, YOU MAY NOT ACCESS OR USE THE SERVICES.
        </p>

        <h2 className="text-base font-bold uppercase tracking-wide mt-10 mb-4" style={{ color: DARK }}>IMPORTANT INFORMATION ABOUT ARBITRATION, CONSENTS AND UPDATES TO THE AGREEMENT</h2>
        <p className="mb-4 uppercase text-xs leading-relaxed">
          <strong>PLEASE BE AWARE THAT SECTION 13 CONTAINS PROVISIONS GOVERNING HOW TO RESOLVE DISPUTES BETWEEN YOU AND DORO MIND.</strong> AMONG OTHER THINGS, SECTION 13 INCLUDES AN AGREEMENT TO ARBITRATE WHICH REQUIRES, WITH LIMITED EXCEPTIONS, THAT ALL DISPUTES BETWEEN YOU AND US WILL BE RESOLVED BY BINDING AND FINAL ARBITRATION. SECTION 13 ALSO CONTAINS A CLASS ACTION AND JURY TRIAL WAIVER. PLEASE READ SECTION 13 CAREFULLY.
        </p>
        <p className="mb-4 uppercase text-xs leading-relaxed">
          UNLESS YOU OPT OUT OF THE AGREEMENT TO ARBITRATE WITHIN THIRTY (30) DAYS: (1) YOU WILL ONLY BE PERMITTED TO PURSUE DISPUTES OR CLAIMS AND SEEK RELIEF AGAINST US ON AN INDIVIDUAL BASIS, NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY CLASS OR REPRESENTATIVE ACTION OR PROCEEDING AND YOU WAIVE YOUR RIGHT TO PARTICIPATE IN A CLASS ACTION LAWSUIT OR CLASS-WIDE ARBITRATION; AND (2) EXCEPT AS OTHERWISE SPECIFIED, YOU ARE WAIVING YOUR RIGHT TO PURSUE DISPUTES OR CLAIMS AND SEEK RELIEF IN A COURT OF LAW AND TO HAVE A JURY TRIAL.
        </p>
        <p className="mb-4 uppercase text-xs leading-relaxed">
          <strong>PLEASE BE AWARE THAT SECTION 6 (DORO MIND COMMUNICATIONS) OF THE AGREEMENT CONTAINS YOUR OPT-IN CONSENT TO RECEIVE COMMUNICATIONS FROM US.</strong>
        </p>

        <h2 className="text-base font-bold uppercase tracking-wide mt-10 mb-4" style={{ color: DARK }}>IMPORTANT INFORMATION ABOUT AUTOMATICALLY RENEWING MEMBERSHIPS</h2>
        <p className="mb-6 uppercase text-xs leading-relaxed">
          IF YOU PURCHASE A RENEWING SUBSCRIPTION, UPON EXPIRATION OF THE INITIAL TERM OF SUCH SUBSCRIPTION, THE SUBSCRIPTION WILL BE AUTOMATICALLY RENEWED FOR ADDITIONAL PERIODS OF THE SAME DURATION AS THE INITIAL TERM AT DORO MIND'S THEN-CURRENT RATE FOR SUCH SUBSCRIPTIONS UNLESS YOU DECLINE TO RENEW YOUR SUBSCRIPTION IN ACCORDANCE WITH THE FEES AND PURCHASE TERMS AND AUTOMATIC RENEWAL PROVISIONS SET FORTH IN SECTION 3 BELOW.
        </p>

        <p className="mb-6">
          <strong>THE AGREEMENT IS SUBJECT TO CHANGE BY DORO MIND IN DORO MIND'S SOLE DISCRETION AT ANY TIME</strong>. When changes are made, Doro Mind will make a new copy of the Terms on the Site and, to the extent applicable, in the App, and any new Supplemental Terms will be made available from within, or through, the affected Services. We will also update the "Last Updated" date at the top of the Terms. If we make material changes to the Terms, we may (and, where required by law, will) also provide notification of changes in another way that we believe is reasonably likely to reach you, such as via e-mail if you have an Account (as defined in Section 2.1) or another manner through the Services (which may include posting an announcement on the Site or App). Doro Mind may require you to provide consent to the updated Agreement in a specified manner before further use of the Services is permitted. If you do not agree to any change(s) after receiving a notice of such change(s), you must stop using the Services. Otherwise, your continued use of the Services constitutes your acceptance of such change(s). PLEASE REGULARLY CHECK THE SERVICES TO VIEW THE THEN-CURRENT TERMS.
        </p>

        {/* ── SECTION 1 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>1. USE OF THE SERVICES.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. The Services.</p>
          <p>The Services are designed to connect clinical patients ("<strong>Patients</strong>") and other individuals who may be seeking non-clinical support services (collectively, "<strong>Members</strong>") with (a) independent mental health professionals ("<strong>Providers</strong>") who deliver mental health services and/or (b) support staff who deliver non-clinical, support services ("<strong>Doro Guides</strong>"), as applicable. Doro Mind does not provide any professional health care services, and Doro Mind is not a medical professional or licensed clinical provider; rather through the Services, Doro Mind provides a technology platform to facilitate your access to Provider Services (as defined below).</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Provider Services.</p>

          <div className="ml-4 mb-4">
            <p className="font-medium mb-2">i. Generally.</p>
            <p className="mb-3">If you are a Patient, you may be able to use the Services to schedule telehealth video appointments with your Provider through a third-party video platform ("<strong>Telehealth Services</strong>"), or you may be able to communicate through a secure messaging platform ("<strong>Secure Messaging Service</strong>") with your Provider, (collectively, "<strong>Provider Services</strong>"). No professional health care services other than Telehealth Services or the Secure Messaging Service with your Provider are available through or in connection with the Services. Doro Mind strongly encourages you to provide all relevant information and discuss all diagnoses and treatment options with your health care team.</p>
            <p><strong>Connecting with Other Users.</strong> You may elect to connect with non-Patient and non-Provider users of the Services, such as your family members, (collectively, "<strong>Other Users</strong>") by inviting such Other Users to join and connect on the Services. You may also have the opportunity to invite non-users to join Telehealth Services appointments and such non-users will not have access to the Services but may be granted access to the applicable third-party video platform. If you elect to connect with other users on the Services, you may be able to communicate via a secure messaging portal. Based on the permissions you grant through the Services, such Other Users may be able to communicate and share and receive information with your health care team.</p>
          </div>

          <div className="ml-4 mb-4">
            <p className="font-medium mb-2">ii. User Sole Responsibility for Provider Services.</p>
            <p>It is your responsibility to seek the advice of a qualified health care provider or mental health professional for your medical needs. Under no circumstances can the Services replace services rendered by your health care provider. If you are a Patient, you are responsible for selecting the Providers you engage with through the Services. You acknowledge that you have a direct relationship with your Provider(s) and Doro Mind is not responsible for, and shall not be held liable for, their advice, any aspect of their treatment, or payment for services the Providers provide to you, and you are responsible for any payments that may be required. You acknowledge and agree that your Provider may not be licensed or legally permitted to provide services in all states or locations.</p>
          </div>

          <div className="ml-4 mb-4">
            <p className="font-medium mb-2">iii. Telehealth Services Disclosures.</p>
            <p className="mb-2">Please note that while the Telehealth Services can improve the convenience and accessibility of communicating with Providers, there are potential risks associated with its use. These risks include, but may not be limited to:</p>
            <ol className="list-decimal ml-6 mb-3 space-y-1">
              <li>Internet connectivity may not be sufficient to allow for appropriate communication with the Provider;</li>
              <li>Individuals not in the session may view and/or hear your session information by eavesdropping, leading to breaches in confidentiality; and</li>
              <li>Failures of the electronic equipment or video conferencing could cause delays in the session, evaluation or treatment.</li>
            </ol>
            <p>Although we and our third-party partners incorporate network and software security protocols that are designed to protect the privacy and security of health information, in some instances, security protocols could fail, causing a breach of privacy of personal health information.</p>
          </div>

          <div className="ml-4 mb-4">
            <p className="font-medium mb-2">iv. Consent for Telehealth Services.</p>
            <p className="mb-2">Telemedicine involves the delivery of professional health care services using electronic communications, information technology, or other means between health care provider and a patient who are not in the same physical location. Telehealth Services may include, but are not limited to:</p>
            <ol className="list-decimal ml-6 mb-3 space-y-1">
              <li>Electronic transmission of medical records, photo images, personal health information, or other data between a patient and health care provider;</li>
              <li>Interactions between a Patient and Provider via audio, video, and/or data communications; and</li>
              <li>The electronic systems used in the Telehealth Services will incorporate network and software security protocols to protect the privacy and security of health information and imaging data, and will include measures designed to safeguard the data to ensure its integrity against intentional or unintentional corruption.</li>
            </ol>
          </div>

          <div className="ml-4 mb-4">
            <p className="font-medium mb-2">v. Your Relationship with Doro Mind.</p>
            <p className="mb-3">You understand that by obtaining Provider Services from your Provider through the Services, you are not entering into a provider-patient relationship with Doro Mind. By accepting the Agreement, you agree and consent to Doro Mind, that your Provider, and not Doro Mind, is sending you disclosures, notices, messages, reports, and other communications. It is your responsibility to monitor these communications. You acknowledge and agree that you will not hold Doro Mind or any Doro Mind affiliate liable for any loss, injury, or claim of any kind resulting from your failure to read these communications or for your failure to comply with any treatment recommendations contained in communications from your Provider.</p>
            <p>The services provided by each Provider are the sole responsibility of such Provider. The Providers are independent providers who are neither our employees nor agents nor representatives. The Services are limited to enabling the Provider Services. The Providers themselves are responsible for performance of all Provider Services. If you believe the Provider Services provided by the Provider do not fit your needs or expectations, you may change to a different Provider. While many providers may offer therapy or similar services through the Services, you should note that due to licensure requirements that differ from jurisdiction to jurisdiction, not all Providers available on the Services will be available for you to connect with, or at any particular time, or for any set period of time. If a Provider you have been connected with stops using the Platform at any time after you have been connected, we will send an email to notify you that your Provider is no longer on the Services and that you can elect to continue to receive care from a new Provider if you wish. Doro Mind makes no representations or warranties regarding Provider Services and disclaims any liability for such Provider Services.</p>
          </div>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Support Services.</p>
          <p className="mb-3">Through the Services, you may access certain information and educational materials, connect with your Doro Guide(s) through the Secure Messaging Service, and schedule one-on-one meetings with Doro Guides to provide support to you as you navigate certain relationships to individuals experiencing serious mental illness (collectively, "<strong>Support Services</strong>").</p>
          <p className="uppercase text-xs leading-relaxed mb-3">
            SUPPORT SERVICES SHOULD NEVER BE USED FOR MEDICAL EMERGENCIES OR URGENT SITUATIONS OR INSTANCES WHERE SOMEONE MAY BE IN DANGER OR REQUIRE IMMEDIATE ASSISTANCE. IF YOU ARE EXPERIENCING ANY KIND OF EMERGENCY, YOU SHOULD CALL 9-1-1 IMMEDIATELY. The content of the Support Services is for informational purposes only. It does not constitute or render professional medical, psychological, therapy, counseling, or other clinical advice, diagnosis, treatment, or recommendations or decisions of any kind by Doro Mind. Doro Mind is not a medical professional, psychologist provider, therapy provider, or other licensed clinical provider, but works with Doro Guides to provide support materials and guidance for general information purposes only. To the extent any of our Doro Guides maintain professional licensure (e.g., therapist licenses), they do not act in such capacity when providing Support Services to you through the Services and do not otherwise provide any such professional services on our behalf. As such, Doro Mind does not make any representations or warranties about the training or skill of any Doro Guides who provide information or communications via the Services.
          </p>
          <p>All information provided by Doro Mind, or in connection with the Support Services, is intended to be for general information purposes and is in no way intended to create a physician-patient, psychologist-patient, therapist-patient, or other similar provider-patient relationship as defined by applicable law. The Services, including the Support Services, provided by Doro Mind are not a substitute or replacement for any licensed clinical services. You should always seek the advice of your chosen health care professionals with any questions or concerns you may have regarding any medical conditions. You acknowledge that your reliance on any information or communications delivered or provided by Doro Guides through the Support Services is solely at your own risk.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">4. Disclaimers for Provider Services and Support Services.</p>
          <p className="uppercase text-xs leading-relaxed mb-3">
            THE SECURE MESSAGING SERVICES AND TELEHEALTH SERVICES ARE NOT INTENDED FOR EMERGENT SITUATIONS AND YOUR HEALTHCARE PROVIDERS' INBOXES MAY NOT BE MONITORED REGULARLY. IF YOU ARE CONSIDERING SUICIDE OR IF YOU ARE THINKING ABOUT HARMING YOURSELF OR OTHERS OR IF YOU FEEL THAT ANY OTHER PERSON MAY BE IN ANY DANGER, CALL YOUR LOCAL EMERGENCY SERVICES NUMBER AND NOTIFY RELEVANT AUTHORITIES, OR CONTACT THE CRISIS AND SUICIDE LIFELINE BY DIALING 988. THE SERVICES ARE NOT DESIGNED FOR USE IN ANY OF THE FOREGOING CASES AND THE PROVIDERS CANNOT PROVIDE THE ASSISTANCE REQUIRED IN ANY OF THE FOREGOING CASES.
          </p>
          <p className="uppercase text-xs leading-relaxed mb-3">
            THE SERVICES ARE INTENDED TO HELP YOU OBTAIN MENTAL HEALTH SERVICES FROM AVAILABLE PROVIDERS ON THE SERVICES. YOU AGREE THAT DORO MIND HAS NO RESPONSIBILITY OR LIABILITY TO YOU RELATED TO ANY SERVICES RENDERED BY YOUR PROVIDER. ANY TREATMENT OR ADVICE IS PROVIDED BY PROVIDERS, NOT BY DORO MIND, AND YOU ACCEPT SUCH SERVICES AT YOUR OWN RISK. PROVIDERS ARE NOT EMPLOYEES, PARTNERS, REPRESENTATIVES, OR AGENTS OF DORO MIND. YOU HEREBY ACKNOWLEDGE THAT DORO MIND DOES NOT SUPERVISE, DIRECT, CONTROL OR ACCEPT ANY RESPONSIBILITY FOR MEDICAL OR MENTAL HEALTH SERVICES RENDERED BY YOUR PROVIDER(S). THE SERVICES DO NOT PROVIDE MEDICAL DIAGNOSIS, ADVICE OR TREATMENT, AND THE SERVICES ARE NOT INTENDED TO DIAGNOSE, TREAT, CURE OR PREVENT ANY DISEASE.
          </p>
          <p className="uppercase text-xs leading-relaxed">
            THE INFORMATION AVAILABLE ON AND THROUGH THE SUPPORT SERVICES IS PRESENTED AS A SUPPLEMENT TO, AND NOT A SUBSTITUTE FOR, THE KNOWLEDGE, SKILL AND JUDGMENT OF QUALIFIED PSYCHIATRISTS, PSYCHOLOGISTS, PHYSICIANS AND HEALTH CARE PROFESSIONALS. YOU HEREBY ACKNOWLEDGE, UNDERSTAND AND AGREE THAT THE SUPPORT SERVICES DO NOT CONSTITUTE THE PRACTICE OF ANY MEDICAL, NURSING OR OTHER PROFESSIONAL HEALTH CARE ADVICE, DIAGNOSIS OR TREATMENT. CONTENT ACCESSED ON OR THROUGH THE SUPPORT SERVICES IS NEITHER COMPLETE NOR EXHAUSTIVE AND DOES NOT COVER ALL DISABILITIES, DISEASES, ILLNESSES AND CONDITIONS OR THEIR MANAGEMENT OR TREATMENT. YOU SHOULD ALWAYS TALK TO A QUALIFIED HEALTH CARE PROVIDER, OR THE APPLICABLE HEALTH CARE PROVIDER OF THE PATIENT SEEKING CARE, FOR SPECIFIC GUIDELINES AND INSTRUCTIONS, INCLUDING THOSE RELATED TO DIAGNOSIS AND TREATMENT OF MEDICAL CONDITIONS. BY PROVIDING THE SUPPORT SERVICES TO YOU, WE ARE IN NO WAY REPRESENTING OR WARRANTING THAT SUCH INFORMATION, CONTENT AND RESOURCES ARE APPLICABLE OR APPROPRIATE FOR YOUR NEEDS AND/OR CONDITION (OR THE NEEDS OR CONDITION OF THE PATIENT YOU ARE AFFILIATED WITH), OR THAT ANY PARTICULAR SERVICE IS SAFE, APPROPRIATE OR EFFECTIVE. IF YOU HAVE OR SUSPECT THAT YOU PERSONALLY, OR THE PATIENT YOU ARE AFFILIATED WITH, IS DEALING WITH A MEDICAL PROBLEM OR CONDITION, PLEASE CONTACT A QUALIFIED HEALTH CARE PROFESSIONAL IMMEDIATELY.
          </p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Rights to use the Services.</p>
          <p>The Services, and any parts thereof, are protected by copyright laws throughout the world. Subject to the Agreement, Doro Mind grants you the right to access and use the features and functionality of the Services. Unless otherwise specified by Doro Mind in a separate license, your right to use any part of the Services is subject to the Agreement. Doro Mind, its suppliers, and service providers reserve all rights not granted in the Agreement. Any unauthorized use of any part of the Services terminates the licenses granted by Doro Mind pursuant to the Agreement.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">6. Application License.</p>
          <p>For any App made available as part of the Services, Doro Mind grants you, subject to your compliance with the Agreement, a limited, non-exclusive, non-transferable, non-sublicensable, revocable license to download, install and use a copy of the App on a single mobile device or computer that you own or control and to run such copy of the App solely for your own personal use. Furthermore, with respect to any App accessed through or downloaded from the Apple App Store (an <strong>"App Store-Sourced Application"</strong>), you will only use the App Store-Sourced Application: (a) on an Apple-branded product that runs the iOS (Apple's proprietary operating system); and (b) as permitted by the "Usage Rules" set forth in the Apple App Store Terms of Service. Notwithstanding the first sentence in this section, with respect to any App accessed through or downloaded from the Google Play store (a "<strong>Google Play Sourced Application</strong>"), you may have additional license rights with respect to use of the App on a shared basis within your designated family group.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">7. Updates.</p>
          <p>You understand that the Services are evolving. You acknowledge and agree that Doro Mind may update the Services with or without notifying you. You may need to update third-party software from time to time in order to use the Services. Any future release, update or other addition to the Services shall be subject to the Agreement.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">8. Certain Restrictions.</p>
          <p>By accessing and using the Services you agree that you will not, and will not permit any third party to: (a) license, sell, rent, lease, transfer, assign, distribute, host, or otherwise commercially exploit the Services or any portion of the Services, including the App, or any content displayed thereon; (b) use any metatags or other "hidden text" using Doro Mind's name or trademarks; (c) frame or utilize framing techniques to enclose any trademark, logo, or other Doro Mind content (including images, text, page layout or form) of Doro Mind; (d) modify, translate, adapt, merge, make derivative works of, disassemble, decompile, reverse-compile or reverse-engineer any part of the Services except to the extent the foregoing restrictions are expressly prohibited by applicable law; (e) access or use the Services in order to build a similar or competitive website, product, or service; and (f) use any manual or automated software, devices or other processes (including but not limited to spiders, robots, scrapers, crawlers, avatars, data mining tools or the like) to "scrape" or download data from any web pages or components of the Services (except that we grant the operators of public search engines revocable permission to use spiders to copy materials from web pages in the Services for the sole purpose of and solely to the extent necessary for creating publicly-available searchable indices of the materials, but not caches or archives of such materials). All copyright and other proprietary notices on the Services (or on any content displayed on the Services) must be retained on all copies thereof.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">9. No Support or Maintenance; Necessary Equipment.</p>
          <p>You acknowledge and agree that Doro Mind will have no obligation to provide you with any support or maintenance in connection with the Services. As between us and you, you are solely responsible for any fees, including Internet connection or mobile fees, that you incur when accessing the Services.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">10. Ownership.</p>
          <p>Excluding any User Content that you may provide (defined in Section 4.1 below), you acknowledge that all the intellectual property rights, including copyrights, patents, trademarks, and trade secrets, in the Services and its content are owned by Doro Mind or Doro Mind's suppliers. Neither the Agreement (nor your access to the Services) transfers to you or any third party any rights, title or interest in or to such intellectual property rights, except for the limited access rights expressly set forth in Section 1. Doro Mind and its suppliers reserve all rights not granted in the Agreement. There are no implied licenses granted under the Agreement.</p>
        </div>

        {/* ── SECTION 2 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>2. REGISTRATION AND ACCOUNTS.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. Registration and Account Creation.</p>
          <p>In order to access and use certain features of the Services, you may need to register or create an account on the Services ("<strong>Account</strong>") and provide certain information about yourself as prompted by the account registration form, including (but not limited to) your name, an e-mail address, photograph, and password. You agree to provide information required for your use of the Services that is, and to update such information so it remains, true, accurate, current and complete. Doro Mind reserves the right to establish eligibility criteria to use the Services, and in some cases, at our sole discretion, impose limitations or restrictions on certain Accounts including, but not limited to, deletion of Accounts.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Access via Third-Party Services.</p>
          <p>You may have the opportunity to access the Services through certain third-party services (e.g., third-party email providers and other social networking sites) ("<strong>TPS</strong>") as part of the functionality of the Services. If you connect via a TPS, you may link your Account with a TPS, by allowing Doro Mind to access your TPS, as is permitted under the applicable terms and conditions that govern your use of each TPS. You represent that you are entitled to grant Doro Mind access to your TPS account (including, for the purposes described herein) without breach by you of any of the terms and conditions that govern your use of the applicable TPS. By granting Doro Mind access to any TPS accounts, you understand that Doro Mind may access, make available and store (if applicable) any information, data, text, software, music, sound, photographs, graphics, video, messages, tags and/or other materials accessible through the Services that you have provided to and stored in your TPS account ("<strong>TPS Content</strong>") so that it is available on and through the Services. Unless otherwise specified in the Agreement, all TPS Content will be considered to be User Content (as defined below). Depending on the TPS account you choose and subject to the privacy settings that you have set in such TPS account, personally identifiable information that you post to your TPS account may be available on and through the Services. PLEASE NOTE THAT YOUR RELATIONSHIP WITH THE THIRD-PARTY SERVICE PROVIDERS ASSOCIATED WITH YOUR THIRD-PARTY TPS ACCOUNTS IS GOVERNED SOLELY BY YOUR AGREEMENT(S) WITH SUCH THIRD-PARTY SERVICE PROVIDERS, AND DORO MIND DISCLAIMS ANY LIABILITY FOR PERSONALLY IDENTIFIABLE INFORMATION THAT MAY BE PROVIDED TO IT BY SUCH THIRD-PARTY SERVICE PROVIDERS IN VIOLATION OF THE PRIVACY SETTINGS THAT YOU HAVE SET IN SUCH THIRD-PARTY ACCOUNTS. Doro Mind is not responsible for any TPS Content, including but not limited to, accuracy or legality of, or infringement by, the TPS Content.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Account Responsibilities.</p>
          <p>You are responsible for maintaining the confidentiality of your Account login information and are fully responsible for all activities that occur under your Account. You agree to immediately notify Doro Mind of any unauthorized use, or suspected unauthorized use of your Account or any other breach of security. You agree not to create an Account using a false identity or false information, or on behalf of someone other than yourself. You agree that you shall monitor your Account to restrict use by minors, and you will accept full responsibility for any unauthorized use of the Services by minors. Doro Mind cannot and will not be liable for any loss or damage arising from your failure to comply with the above requirements.</p>
        </div>

        {/* ── SECTION 3 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>3. PAYMENT.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. Payment.</p>
          <p>You agree to pay all fees or charges ("<strong>Fees</strong>") associated with your Account in accordance with the fees, charges and billing terms in effect at the time a Fee is due and payable. For more information on our current fee structure for our Member subscription offerings (each, a "<strong>Membership</strong>"), please visit our webpage at doromind.com. By providing Doro Mind and/or our Payment Processor (as defined below) with your payment method (<em>e.g.</em>, valid credit card) ("<strong>Payment Method</strong>"), you agree that Doro Mind and/or our Payment Processor is authorized to immediately invoice your Account for all Fees due and payable to Doro Mind hereunder and that no additional notice or consent is required. Your Payment Method agreement governs your use of the designated credit card, and you must refer to that agreement, not this Agreement, to determine your rights and liabilities. You shall immediately notify Doro Mind of any change in your payment information to maintain its completeness and accuracy. Doro Mind reserves the right at any time to change its prices and billing methods in its sole discretion. Your failure to provide accurate payment information to Doro Mind and/or our Payment Processor or our inability to collect payment constitutes your material breach of this Agreement. <strong>DORO MIND RESERVES THE RIGHT TO CHANGE ITS FEE STRUCTURE FOR ACCESS TO AND USE OF ANY OF THE SERVICES IN THE FUTURE.</strong></p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Third-Party Payment Processor.</p>
          <p className="mb-3">Doro Mind currently uses Stripe Inc. and its affiliates ("<strong>Stripe</strong>"), and Apple Pay as its third-party service providers for payment services (<em>e.g.</em>, card acceptance and related services) (each, a "<strong>Payment Processor</strong>"). By making a purchase on the Services, you agree that Doro Mind may share any information and payment instructions you provide with its applicable Payment Processor to the minimum extent required to complete your transaction. You also authorize our Payment Processors to charge your payment method for all Fees due and payable to Doro Mind hereunder, and that no additional notice or consent is required. YOU REPRESENT AND WARRANT THAT YOU HAVE THE LEGAL RIGHT TO USE ANY PAYMENT METHOD USED TO PAY ANY AMOUNTS OWED IN CONNECTION WITH THE SERVICES. You also agree:</p>
          <div className="ml-4 space-y-3">
            <p><strong>Apple Pay.</strong> By making payments on Apple Pay via the Services, you agree to be bound by Apple Pay's terms and conditions (currently accessible at <a href="http://apple.com/legal/applepayments/direct-payments/" className="underline" style={{ color: ORANGE }}>apple.com/legal/applepayments/direct-payments/</a>). If you make any payment by Apple Pay, you also agree to be bound by Apple Pay's Privacy Notice (currently accessible at <a href="http://apple.com/legal/applepayments/privacy-notice" className="underline" style={{ color: ORANGE }}>apple.com/legal/applepayments/privacy-notice</a>).</p>
            <p><strong>Stripe.</strong> If you make any payment by Stripe, you agree to be bound by Stripe's Privacy Policy (currently accessible at <a href="https://stripe.com/us/privacy" className="underline" style={{ color: ORANGE }}>stripe.com/us/privacy</a>) and its Terms of Service (currently accessible at <a href="https://stripe.com/ssa" className="underline" style={{ color: ORANGE }}>stripe.com/ssa</a>).</p>
          </div>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Automatic Renewal for Membership Subscriptions.</p>
          <p className="mb-3">You may have the opportunity to order a monthly or annual Membership subscription to the Services. If your order a Membership subscription, such subscription will continue indefinitely until terminated in accordance with this Agreement. After your initial subscription period, and again after any subsequent subscription period, such subscription will automatically commence on the first day following the end of such period (each a "<strong>Renewal Commencement Date</strong>") and continue for a period of equivalent duration to the initial subscription period, at Doro Mind's then-current price for such subscription. You agree that your Account will be subject to this automatic renewal feature unless you cancel your subscription prior to the Renewal Commencement Date, by clicking "Unsubscribe" in your account settings or emailing <a href="mailto:hello@doromind.com" className="underline" style={{ color: ORANGE }}>hello@doromind.com</a>. Failure to cancel your automatically-renewing subscription in accordance with this Section 3.3 will result in a charge for the full amount of your next billing payment.</p>
          <p>If you cancel your Membership, you may use your Membership until the end of your then-current subscription term; your Membership will not be renewed after your then-current term expires. However, you will not be eligible for a prorated refund of any portion of the Membership subscription Fees paid for the then-current subscription period. By subscribing, you authorize Doro Mind to charge your Payment Method now, and again at the beginning of any subsequent subscription period.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Taxes.</p>
          <p>The subtotal of Fees presented to you on the Service prior to making a payment may not include Sales Tax (defined below) that may be due in connection with such purchase. If Doro Mind determines it has a legal obligation to collect Sales Tax from you in connection with this Agreement, Doro Mind shall collect such Sales Tax in addition to the subtotal Fees, and the subtotal Fees and Sales Tax shall comprise the total Fees for any purchase. For purposes of this section, "<strong>Sales Tax</strong>" means any sales or use tax and any other tax measured by sales proceeds that is the functional equivalent of a sales tax where the applicable taxing jurisdiction does not otherwise impose a sales or use tax.</p>
        </div>

        {/* ── SECTION 4 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>4. USER CONTENT.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. User Content.</p>
          <p>"<strong>User Content</strong>" means any and all information and content that a user submits to, or uses with, the Services (<em>e.g.</em>, User Content may include information you include in your profile). You are solely responsible for your User Content. You assume all risks associated with use of your User Content, including any reliance on its accuracy, completeness or usefulness by others, or any disclosure of your User Content that personally identifies you or any third party. You hereby represent and warrant that your User Content does not violate Section 5. You further represent that you own and/or have a royalty-free, perpetual, irrevocable, worldwide, non-exclusive right (including any moral rights) and license to use, license, reproduce, modify, adapt, publish, translate, create derivative works from, distribute, derive revenue or other remuneration from, and communicate to the public, perform and display your User Content (in whole or in part) worldwide and/or to incorporate it in other works in any form, media or technology now known or later developed, for the full term of any worldwide intellectual property right that may exist in your User Content. You may not represent or imply to others that your User Content is in any way provided, sponsored or endorsed by Doro Mind. Because you are responsible for your User Content, you may expose yourself to liability if, for example, your User Content violates Section 5. Except as required by HIPAA or related state-specific privacy laws and regulations, Doro Mind is not obligated to backup any User Content, and your User Content may be deleted at any time without prior notice. You are solely responsible for creating and maintaining your own backup copies of your User Content if you desire.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. License.</p>
          <p>You hereby grant (and you represent and warrant that you have the right to grant) to Doro Mind an irrevocable, nonexclusive, royalty-free and fully-paid, worldwide license to reproduce, distribute, publicly display and perform, prepare derivative works of, incorporate into other works, and otherwise use and exploit your User Content, and to grant sublicenses of the foregoing rights, solely for the purposes of including your User Content in connection with the Services. You hereby irrevocably waive (and agree to cause to be waived) any claims and assertions of moral rights or attribution with respect to your User Content.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Sharing your Health Information.</p>
          <p>You acknowledge and agree that your personal information, including test results, may be shared by and among the Provider(s) involved in your treatment journey, subject to your separate written authorization. For the avoidance of doubt, the terms of your separate written authorization will control and supersede these Terms with respect to the subject matter of such written authorization.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">4. Enforcement.</p>
          <p>We reserve the right (but have no obligation) to review any User Content, and to investigate and/or take appropriate action against you in our sole discretion if you violate Section 5 or any other provision of the Agreement or otherwise create liability for us or any other person. Such action may include removing or modifying your User Content, terminating your Account in accordance with Section 12, and/or reporting you to law enforcement authorities.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Feedback.</p>
          <p>If you provide Doro Mind with any feedback or suggestions regarding the Services ("<strong>Feedback</strong>"), you hereby assign to Doro Mind all rights in such Feedback and agree that Doro Mind shall have the right to use and fully exploit such Feedback and related information in any manner it deems appropriate. Doro Mind will treat any Feedback you provide to Doro Mind as non-confidential and non-proprietary. You agree that you will not submit to Doro Mind any information or ideas that you consider to be confidential or proprietary.</p>
        </div>

        {/* ── SECTION 5 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>5. ACCEPTABLE USE POLICY.</h2>
        <p className="mb-6">You agree not to: (a) use the Services to upload, transmit, display, or distribute any User Content that (i) violates any third-party right, including any copyright, trademark, patent, trade secret, moral right, privacy right, right of publicity, or any other intellectual property or proprietary right; or (ii) that is in violation of any law, regulation, or obligations or restrictions imposed by any third party, or is otherwise objectionable; (b) upload, transmit, or distribute to or through the Services any computer viruses, worms, or any software intended to damage or alter a computer system or data; (c) send through the Services unsolicited or unauthorized advertising, promotional materials, junk mail, spam, chain letters, pyramid schemes, or any other form of duplicative or unsolicited messages, whether commercial or otherwise; (d) abuse other users' personal information that you receive through the Services, such as to harvest, collect, gather or assemble information or data regarding other users, including e-mail addresses, without their consent; (e) interfere with, disrupt, or create an undue burden on servers or networks connected to the Services, or violate the regulations, policies or procedures of such networks; (f) attempt to gain unauthorized access to the Services (or to other computer systems or networks connected to or used together with the Services), whether through password mining or any other means; (g) interfere with any other user's use and enjoyment of the Services; (h) impersonate any person or entity, including any employee or representative of Doro Mind; (i) record or screen-capture Content that is made available to you on the Services; (j) use or rely on the Services in an emergency situation; or (k) use software or automated agents or scripts to produce multiple accounts on the Services, or to generate automated searches, requests, or queries to (or to strip, scrape, or mine data from) the Services (<em>provided</em>, <em>however</em>, that we conditionally grant to the operators of public search engines revocable permission to use spiders to copy materials from the Site for the sole purpose of and solely to the extent necessary for creating publicly-available searchable indices of the materials, but not caches or archives of such materials, subject to the parameters set forth in our robots.txt file).</p>

        {/* ── SECTION 6 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>6. DORO MIND COMMUNICATIONS.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. E-mail.</p>
          <p>You may have the opportunity to provide us with your e-mail address. By providing your e-mail address to us, you consent to receive e-mail communications from Doro Mind and your Provider. E-mail communications from Doro Mind may include communications about the Services, including messages related to the care you receive through the Provider Services.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. SMS.</p>
          <p>Doro Mind may offer one or more mobile message programs (collectively, the "<strong>Message Service</strong>") that allow users to receive SMS/MMS mobile messages by opting-in such as through online or application-based enrollment forms. We do not charge for the Message Service, but you are responsible for all charges and fees associated with mobile messaging imposed by your wireless carrier and you acknowledge that your carrier may charge you or deduct usage credit from your account when you text us or we send messages to you. Message and data rates may apply. By enrolling a telephone number in the Message Service, you authorize us to send SMS and MMS mobile messages to the number you specify, and you represent that you are authorized to receive mobile messages at such number. The messages sent through the Message Service may include service-related updates such as notifications alerting you to an upcoming appointment with a Provider, and other communications to facilitate your access to our offerings. You agree that these messages may be transmitted using an automatic telephone dialing system ("<strong>ATDS</strong>"), other automated systems for the selection or dialing of telephone numbers, or different technology. Your consent to receive mobile messages via an ATDS or other automated system for the selection or dialing of numbers is not required (directly or indirectly) as a condition of purchasing any property, goods or services. While you consent to receive messages sent using an ATDS, the foregoing shall not be interpreted to suggest or imply that any or all of our messages are sent using such a system. Message frequency varies. If you do not wish to continue participating in a Message Service program we offer, reply with the keyword STOP to any mobile message you receive from that program to opt out. You may receive an additional mobile message confirming your decision to opt out. You acknowledge that our text message platform may not recognize and respond to unsubscribe requests that alter, change, or modify the STOP keyword command and you agree that that we and our service providers will have no liability for failing to honor such requests. To the extent you subscribe to more than one Message Service program that we operate, you must unsubscribe from each program separately. For Message Service support or assistance, text the HELP keyword in response to any message you receive through the Message Service. Please note that the use of this email address is not an acceptable method of opting out of the Message Service. We may change any short code or telephone number we use to operate the Message Service at any time with notice to you. You acknowledge that any messages, including any STOP or HELP requests, you send to a short code or telephone number we have changed may not be received and we are not responsible for honoring requests made in such messages. The Message Service may not be available in all areas or supported by all carriers or all devices. Check with your carrier for details. Delivery of mobile messages is subject to effective transmission from your wireless carrier/network operator and is outside of our control. We and the wireless carriers supported by the Message Service are not liable for any failed, delayed or undelivered messages. If you decide to change your mobile phone number, you agree to first opt out of each Message Service program in which your number is enrolled.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Push Notifications.</p>
          <p>By entering into this Agreement or using the App, you agree to receive push notifications from us. Such communications from us may include but are not limited to operational communications concerning your Account, appointment reminders, and notifications related to Secure Messaging Services.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">4. In-App Chat.</p>
          <p>You may be able to chat with our in-app support tool that utilizes artificial intelligence technology. You acknowledge and agree that: (a) such tools may provide responses that are inaccurate or inappropriate as a response to the input provided, and (b) Doro Mind shall have no responsibility or liability arising from the provision of inaccurate or inappropriate responses or any decisions made in reliance on such responses and communications.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Electronic Communications.</p>
          <p>The communications between you and Doro Mind use electronic means, whether you use the Services or send us e-mails, or whether Doro Mind posts notices on the Services or communicates with you via e-mail. For contractual purposes, you (a) consent to receive communications from Doro Mind in an electronic form; and (b) agree that all terms and conditions, agreements, notices, disclosures, and other communications that Doro Mind provides to you electronically satisfy any legal requirement that such communications would satisfy if they were to be in a hardcopy writing. The foregoing does not affect your non-waivable rights, or your statutory rights, including but not limited to the Electronic Signatures in Global and National Commerce Act at 15 U.S.C. §7001 et seq.</p>
        </div>

        {/* ── SECTION 7 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>7. INDEMNIFICATION.</h2>
        <p className="mb-6">You agree to indemnify and hold Doro Mind (and its officers, employees, and agents) harmless, including costs and attorneys' fees, from any claim or demand made by any third party due to or arising out of (a) your use of the Services, (b) your User Content, (c) your violation of the Agreement, or (d) your violation of applicable laws or regulations. Doro Mind reserves the right, at your expense, to assume the exclusive defense and control of any matter for which you are required to indemnify us, and you agree to cooperate with our defense of these claims. You agree not to settle any matter without the prior written consent of Doro Mind. Doro Mind will use reasonable efforts to notify you of any such claim, action or proceeding upon becoming aware of it.</p>

        {/* ── SECTION 8 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>8. THIRD-PARTY LINKS AND APPLICATIONS; OTHER USERS.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. Third-Party Links and Applications.</p>
          <p>The Services may contain links to third-party websites and services, and applications for third parties (collectively, "<strong>Third-Party Links and Applications</strong>"). Such Third-Party Links and Applications are not under the control of Doro Mind, and Doro Mind is not responsible for any Third-Party Links and Applications. Doro Mind provides access to these Third-Party Links and Applications only as a convenience to you, and does not review, approve, monitor, endorse, warrant, or make any representations with respect to Third-Party Links and Applications. You use all Third-Party Links and Applications at your own risk, and should apply a suitable level of caution and discretion in doing so. When you click on any of the Third-Party Links and Applications, the applicable third-party's terms and policies apply, including the third-party's privacy and data-gathering practices. You should make whatever investigation you feel necessary or appropriate before proceeding with any transaction in connection with such Third-Party Links and Applications.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Other Users.</p>
          <p>Each User is solely responsible for any and all of its own User Content. Because we do not control User Content, you acknowledge and agree that we are not responsible for any User Content, whether provided by you or by others. We make no guarantees regarding the accuracy, currency, suitability, or quality of any User Content. Your interactions with other Service users are solely between you and such users. You agree that Doro Mind will not be responsible for any loss or damage incurred as the result of any such interactions. If there is a dispute between you and any Service user, we are under no obligation to become involved.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Release.</p>
          <p>You hereby release and forever discharge Doro Mind (and our officers, employees, agents, successors, and assigns) from, and hereby waive and relinquish, each and every past, present and future dispute, claim, controversy, demand, right, obligation, liability, action and cause of action of every kind and nature (including personal injuries, death, and property damage), that has arisen or arises directly or indirectly out of, or that relates directly or indirectly to, the Services (including any interactions with, or act or omission of, other Service users or any Third-Party Links and Applications). IF YOU ARE A CALIFORNIA RESIDENT, YOU HEREBY WAIVE CALIFORNIA CIVIL CODE SECTION 1542 IN CONNECTION WITH THE FOREGOING, WHICH STATES: "A GENERAL RELEASE DOES NOT EXTEND TO CLAIMS WHICH THE CREDITOR DOES NOT KNOW OR SUSPECT TO EXIST IN HIS OR HER FAVOR AT THE TIME OF EXECUTING THE RELEASE, WHICH IF KNOWN BY HIM OR HER MUST HAVE MATERIALLY AFFECTED HIS OR HER SETTLEMENT WITH THE DEBTOR."</p>
        </div>

        {/* ── SECTION 9 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>9. COOKIES.</h2>
        <p className="mb-6">Doro Mind uses "cookies" to help you personalize your online experience. A cookie is a text file that is placed on your hard disk by a web page server. Cookies cannot be used to run programs or deliver viruses to your computer. Cookies are uniquely assigned to you and can only be read by a web server in the domain that issued the cookie to you. You have the ability to accept or decline cookies. Most Web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. For more information about how we may use cookies or similar technologies, please see our Privacy Policy.</p>

        {/* ── SECTION 10 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>10. DISCLAIMERS.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. AS IS.</p>
          <p className="uppercase text-xs leading-relaxed">THE SERVICES ARE PROVIDED "AS-IS" AND "AS AVAILABLE" AND WE (AND OUR SUPPLIERS) EXPRESSLY DISCLAIM ANY WARRANTIES AND CONDITIONS OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING THE WARRANTIES OR CONDITIONS OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, QUIET ENJOYMENT, ACCURACY, OR NON-INFRINGEMENT. WE (AND OUR SUPPLIERS) MAKE NO WARRANTY THAT THE SERVICES: (A) WILL MEET YOUR REQUIREMENTS; (B) WILL BE AVAILABLE ON AN UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE BASIS; OR (C) WILL BE ACCURATE, RELIABLE, FREE OF VIRUSES OR OTHER HARMFUL CODE, COMPLETE, LEGAL, OR SAFE. IF APPLICABLE LAW REQUIRES ANY WARRANTIES WITH RESPECT TO THE SERVICES, ALL SUCH WARRANTIES ARE LIMITED IN DURATION TO NINETY (90) DAYS FROM THE DATE OF FIRST USE.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. NOT MEDICAL OR MENTAL HEALTH SERVICES.</p>
          <p className="uppercase text-xs leading-relaxed mb-3">THE SERVICES DO NOT PROVIDE MEDICAL DIAGNOSIS, ADVICE OR TREATMENT, AND THE SERVICES ARE NOT INTENDED TO DIAGNOSE, TREAT, CURE OR PREVENT ANY MENTAL HEALTH DISORDERS. DORO MIND IS NOT A LICENSED HEALTH CARE PROVIDER, NOR DOES IT RENDER HEALTHCARE ADVICE OR SERVICES. YOU ARE SOLELY RESPONSIBLE FOR USING YOUR OWN JUDGEMENT IN ASSESSING THE VALIDITY AND USEFULNESS OF ANY RESULTS OR OTHER INFORMATION MADE AVAILABLE THROUGH THE SERVICES. THE USE OF INFORMATION PROVIDED THROUGH THE SERVICES IS SOLELY AT YOUR OWN RISK. YOU ACKNOWLEDGE THAT SOME OF THE CONTENT THAT IS PROVIDED THROUGH THE SERVICES MAY BE PROVIDED BY LICESNED CLINICIANS AND OTHER HEALTH CARE PROFESSIONALS, HOWEVER, TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, THE PROVISION OF SUCH INFORMATION DOES NOT CREATE A PROFESSIONAL/PATIENT RELATIONSHIP BETWEEN YOU AND DORO MIND. YOU ACKNOWLEDGE AND AGREE THAT: (1) YOUR USE OF THE SUPPORT SERVICES IS FOR INFORMATIONAL PURPOSES ONLY; (2) DORO MIND DOES NOT PROVIDE ANY PROFESSIONAL MEDICAL, PSYCHOLOGICAL, THERAPY, COUNSELING, OR OTHER CLINICAL SERVICES OR ADVICE AND SHALL NOT BE USED AS A SUBSTITUTE OR REPLACEMENT FOR SUCH PROFESSIONAL SERVICES OR ADVICE; (3) YOU SHOULD NEVER DISREGARD, AVOID, OR DELAY IN OBTAINING ANY PROFESSIONAL CLINICAL ADVICE FROM A QUALIFIED HEALTH CARE PROFESSIONAL BECAUSE OF INFORMATION YOU RECEIVE FROM OUR SERVICES; AND (4) YOUR RELIANCE ON ANY INFORMAITON OR COMMUNICATIONS DELIVERED OR PROVIDED THROUGH THE SERVICES IS SOLELY AT YOUR OWN RISK.</p>
          <p className="uppercase text-xs leading-relaxed">SOME JURISDICTIONS DO NOT ALLOW THE EXCLUSION OF IMPLIED WARRANTIES, SO THE ABOVE EXCLUSION MAY NOT APPLY TO YOU. SOME JURISDICTIONS DO NOT ALLOW LIMITATIONS ON HOW LONG AN IMPLIED WARRANTY LASTS, SO THE ABOVE LIMITATION MAY NOT APPLY TO YOU.</p>
        </div>

        {/* ── SECTION 11 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>11. LIMITATION ON LIABILITY.</h2>
        <p className="uppercase text-xs leading-relaxed mb-4">
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL DORO MIND (OR OUR SUPPLIERS) BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY LOST PROFITS, LOST DATA, COSTS OF PROCUREMENT OF SUBSTITUTE PRODUCTS, OR ANY INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL OR PUNITIVE DAMAGES ARISING FROM OR RELATING TO THE AGREEMENT OR YOUR USE OF, OR INABILITY TO USE, THE SERVICES OR ANY PART THEREOF, EVEN IF DORO MIND HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. ACCESS TO, AND USE OF, THE SERVICES ARE AT YOUR OWN DISCRETION AND RISK, AND YOU WILL BE SOLELY RESPONSIBLE FOR ANY DAMAGE TO YOUR DEVICE OR COMPUTER SYSTEM, OR LOSS OF DATA RESULTING THEREFROM.
        </p>
        <p className="uppercase text-xs leading-relaxed mb-4">
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR LIABILITY TO YOU FOR ANY DAMAGES ARISING FROM OR RELATED TO THE AGREEMENT (FOR ANY CAUSE WHATSOEVER AND REGARDLESS OF THE FORM OF THE ACTION), WILL AT ALL TIMES BE LIMITED TO FIFTY DOLLARS ($50). THE EXISTENCE OF MORE THAN ONE CLAIM WILL NOT ENLARGE THIS LIMIT. YOU AGREE THAT OUR SUPPLIERS WILL HAVE NO LIABILITY OF ANY KIND ARISING FROM OR RELATING TO THE AGREEMENT.
        </p>
        <p className="uppercase text-xs leading-relaxed">
          SOME JURISDICTIONS DO NOT ALLOW THE LIMITATION OR EXCLUSION OF LIABILITY FOR INCIDENTAL OR CONSEQUENTIAL DAMAGES, SO THE ABOVE LIMITATION OR EXCLUSION MAY NOT APPLY TO YOU. THE LIMITATIONS OF DAMAGES SET FORTH ABOVE ARE FUNDAMENTAL ELEMENTS OF THE BASIS OF THE BARGAIN BETWEEN DORO MIND AND YOU.
        </p>

        {/* ── SECTION 12 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>12. TERM AND TERMINATION.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. Term.</p>
          <p>This Agreement commences on the date when you accept it (as described in the preamble above) and remain in full force and effect while you use the Services or maintain an Account, unless terminated earlier in accordance with this Agreement.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Termination.</p>
          <p>Doro Mind has the right to suspend or terminate the function or existence of all or any part of the Services and/or your Account at any time, and without notice as it deems advisable, including where you violate this Agreement, as required by law, or due to security or welfare concerns. To the extent permitted by applicable law, Doro Mind shall not be liable to you or any third party(s) for any loss or damage that is caused by or arises from or in connection with any such suspensions or terminations. You may terminate this Agreement, your Account or your access to the Services at any time, for any reason by sending an email to: <a href="mailto:hello@doromind.com" className="underline" style={{ color: ORANGE }}>hello@doromind.com</a>.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Effect of Termination.</p>
          <p>Termination of your Account includes removal of access to the Services and barring of further use of the Services and also includes deletion of your password and all related information, files and data associated with or inside your Account (or any part thereof), including your User Content. Upon termination of your Account, your right to use the Services will automatically terminate immediately. You understand that any termination of your Account may involve deletion of User Content associated therewith from our live databases. All provisions of this Agreement which by their nature should survive, shall survive termination of your Account, including without limitation, ownership provisions, warranty disclaimers, and limitation of liability.</p>
        </div>

        {/* ── SECTION 13 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>13. ARBITRATION CLAUSE AND CLASS ACTION WAIVER.</h2>
        <p className="mb-4 italic">Please read the following arbitration agreement in this section ("Arbitration Agreement") carefully. It requires that you and Doro Mind arbitrate disputes against each other.</p>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. Applicability of Arbitration Agreement.</p>
          <p>Subject to the terms of this Arbitration Agreement, you and Doro Mind agree that any dispute, claim, or disagreement arising out of or relating in any way to your access to or use of the Services, any communications you receive, any products sold or distributed through the Services, or the Terms, including claims and disputes that arose between us before the effective date of these Terms (each, a "<strong>Dispute</strong>") will be resolved by binding arbitration, rather than in court, except that: (a) you and Doro Mind may assert claims or seek relief in small claims court if such claims qualify and remain in small claims court; and (b) you or Doro Mind may seek equitable relief in court for infringement or other misuse of intellectual property rights (such as trademarks, trade dress, domain names, trade secrets, copyrights, and patents). For purposes of this Arbitration Agreement, "Dispute" will also include disputes that arose or involve facts occurring before the existence of this or any prior versions of the Terms as well as claims that may arise after the termination of these Terms.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Informal Dispute Resolution.</p>
          <p className="mb-3">There may be instances when a Dispute arises between you and Doro Mind. If that occurs, Doro Mind is committed to working with you to reach a reasonable resolution. You and Doro Mind agree that good-faith informal efforts to resolve Disputes can result in a prompt, low‐cost and mutually-beneficial outcome. You and Doro Mind therefore agree that before either party commences arbitration against the other (or initiates an action in small claims court if a party so elects), we will personally meet and confer telephonically or via videoconference, in a good-faith effort to resolve informally any Dispute covered by this Arbitration Agreement ("<strong>Informal Dispute Resolution Conference</strong>"). If you are represented by counsel, your counsel may participate in the conference, but you also agree to participate in the conference.</p>
          <p className="mb-3">The party initiating a Dispute must give notice to the other party in writing of its intent to initiate an Informal Dispute Resolution Conference ("<strong>Notice</strong>"), which Informal Dispute Resolution Conference must occur within forty-five (45) days after the other party receives such Notice, unless an extension is mutually agreed-upon by the parties in writing. Notice to Doro Mind that you intend to initiate an Informal Dispute Resolution Conference should be sent by e-mail to <a href="mailto:hello@doromind.com" className="underline" style={{ color: ORANGE }}>hello@doromind.com</a> or regular mail to our offices located at Doro Mind Inc.: 418 Broadway, Suite #5249 Albany, NY 12207 Attn: Doro Mind Operations. The Notice must include: (a) your name, telephone number, mailing address, e-mail address associated with your account (if you have one); (b) the name, telephone number, mailing address and e-mail address of your counsel, if any; and (c) a description of your Dispute.</p>
          <p>The Informal Dispute Resolution Conference will be individualized such that a separate conference must be held each time either party initiates a Dispute, even if the same law firm or group of law firms represents multiple users in similar cases, unless all parties agree; multiple individuals initiating a Dispute cannot participate in the same Informal Dispute Resolution Conference unless all parties agree. In the time between a party's receiving the Notice and the Informal Dispute Resolution Conference, nothing in this Arbitration Agreement will prohibit the parties from engaging in informal communications to resolve the initiating party's Dispute. Engaging in the Informal Dispute Resolution Conference is a condition precedent and requirement that must be fulfilled before commencing arbitration. The statute of limitations and any filing fee deadlines will be tolled while the parties engage in the Informal Dispute Resolution Conference process required by this section.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Waiver of Jury Trial.</p>
          <p><strong>YOU AND DORO MIND HEREBY WAIVE ANY CONSTITUTIONAL AND STATUTORY RIGHTS TO SUE IN COURT AND HAVE A TRIAL IN FRONT OF A JUDGE OR A JURY</strong>. You and Doro Mind are instead electing that all Disputes will be resolved by arbitration under this Arbitration Agreement, except as specified in the subsection titled "Applicability of Arbitration Agreement" above. There is no judge or jury in arbitration, and court review of an arbitration award is subject to very limited review.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">4. Waiver of Class and Other Non-Individualized Relief.</p>
          <p><strong>YOU AND DORO MIND AGREE THAT, EXCEPT AS SPECIFIED IN SUBSECTION 13.9 (BATCH ARBITRATION), EACH OF US MAY BRING CLAIMS AGAINST THE OTHER ONLY ON AN INDIVIDUAL BASIS AND NOT ON A CLASS, REPRESENTATIVE, OR COLLECTIVE BASIS, AND THE PARTIES HEREBY WAIVE ALL RIGHTS TO HAVE ANY DISPUTE BE BROUGHT, HEARD, ADMINISTERED, RESOLVED, OR ARBITRATED ON A CLASS, COLLECTIVE, REPRESENTATIVE, OR MASS ACTION BASIS. ONLY INDIVIDUAL RELIEF IS AVAILABLE, AND DISPUTES OF MORE THAN ONE CUSTOMER OR USER CANNOT BE ARBITRATED OR CONSOLIDATED WITH THOSE OF ANY OTHER CUSTOMER OR USER</strong>. Subject to this Arbitration Agreement, the arbitrator may award declaratory or injunctive relief only in favor of the individual party seeking relief and only to the extent necessary to provide relief warranted by the party's individual claim. Nothing in this paragraph is intended to, nor will it, affect the terms and conditions under the subsection 13.9 (Batch Arbitration). Notwithstanding anything to the contrary in this Arbitration Agreement, if a court decides by means of a final decision, not subject to any further appeal or recourse, that the limitations of this subsection, "Waiver of Class and Other Non-Individualized Relief," are invalid or unenforceable as to a particular claim or request for relief (such as a request for public injunctive relief), you and Doro Mind agree that that particular claim or request for relief (and only that particular claim or request for relief) will be severed from the arbitration and may be litigated in the state or federal courts located in New York, New York. All other Disputes will be arbitrated or litigated in small claims court. This subsection does not prevent you or Doro Mind from participating in a class-wide settlement of claims.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Rules and Forum.</p>
          <p className="mb-3">These Terms evidence a transaction involving interstate commerce; and notwithstanding any other provision herein with respect to the applicable substantive law, the Federal Arbitration Act, 9 U.S.C. § 1 et seq., will govern the interpretation and enforcement of this Arbitration Agreement and any arbitration proceedings. If the Informal Dispute Resolution Process described above does not resolve satisfactorily within sixty (60) days after receipt of Notice, you and Doro Mind agree that either party shall have the right to finally resolve the Dispute through binding arbitration. The arbitration will be conducted by JAMS, an established alternative dispute resolution provider. Disputes involving claims, counterclaims, or request for relief under $250,000, not inclusive of attorneys' fees and interest, will be subject to JAMS's most current version of the Streamlined Arbitration Rules and procedures available at <a href="http://www.jamsadr.com/rules-streamlined-arbitration/" className="underline" style={{ color: ORANGE }}>http://www.jamsadr.com/rules-streamlined-arbitration/</a>; all other disputes will be subject to JAMS's most current version of the Comprehensive Arbitration Rules and Procedures, available at <a href="http://www.jamsadr.com/rules-comprehensive-arbitration/" className="underline" style={{ color: ORANGE }}>http://www.jamsadr.com/rules-comprehensive-arbitration/</a>. JAMS's rules are also available at www.jamsadr.com or by calling JAMS at 800-352-5267. If JAMS is not available to arbitrate, the parties will select an alternative arbitral forum. Your responsibility to pay any JAMS fees and costs will be solely as set forth in the applicable JAMS rules.</p>
          <p className="mb-3">A party who wishes to initiate arbitration must provide the other party with a request for arbitration (the "<strong>Request</strong>"). The Request must include: (1) the name, telephone number, mailing address, e-mail address of the party seeking arbitration and the account username (if applicable) as well as the e-mail address associated with any applicable account; (2) a statement of the legal claims being asserted and the factual bases of those claims; (3) a description of the remedy sought and an accurate, good‐faith calculation of the amount in controversy in United States Dollars; (4) a statement certifying completion of the Informal Dispute Resolution process as described above; and (5) evidence that the requesting party has paid any necessary filing fees in connection with such arbitration.</p>
          <p>If the party requesting arbitration is represented by counsel, the Request will also include counsel's name, telephone number, mailing address, and e-mail address. Such counsel must also sign the Request. By signing the Request, counsel certifies to the best of counsel's knowledge, information, and belief, formed after an inquiry reasonable under the circumstances, that: (1) the Request is not being presented for any improper purpose, such as to harass, cause unnecessary delay, or needlessly increase the cost of dispute resolution; (2) the claims, defenses and other legal contentions are warranted by existing law or by a nonfrivolous argument for extending, modifying, or reversing existing law or for establishing new law; and (3) the factual and damages contentions have evidentiary support or, if specifically so identified, will likely have evidentiary support after a reasonable opportunity for further investigation or discovery.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">6. Location.</p>
          <p>Unless you and Doro Mind otherwise agree, the arbitration will be conducted in the county where you reside. If your claim does not exceed $10,000, then the arbitration will be conducted solely on the basis of documents you and Doro Mind submit to the arbitrator, unless you request a hearing or the arbitrator determines that a hearing is necessary. If your claim exceeds $10,000, your right to a hearing will be determined by the applicable JAMS rules. Subject to applicable JAMS rules, the arbitrator will have the discretion to direct a reasonable exchange of information by the parties, consistent with the expedited nature of the arbitration.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">7. Arbitrator.</p>
          <p>The arbitrator will be either a retired judge or an attorney licensed to practice law and will be selected by the parties from the JAMS's roster of arbitrators. If the parties are unable to agree upon an arbitrator within thirty-five (35) days of delivery of the Request, then JAMS will appoint the arbitrator in accordance with JAMS rules.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">8. Authority of Arbitrator.</p>
          <p>The arbitrator has exclusive authority to resolve any dispute relating to the interpretation, applicability, or enforceability of this binding arbitration agreement. The arbitration proceeding will not be consolidated with any other matters or joined with any other cases or parties, except for batch arbitration as described below. The arbitrator shall have the authority to grant motions dispositive of all or part of any claim. The arbitrator shall issue a written award and statement of decision describing the essential findings and conclusions on which the award is based, including the calculation of any damages awarded. The arbitrator has the same authority to award relief on an individual basis that a judge in a court of law would have. The award of the arbitrator is final and binding upon you and Doro Mind.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">9. Batch Arbitration.</p>
          <p className="mb-3">To increase the efficiency of administration and resolution of arbitrations, you and Doro Mind agree that in the event that there are one hundred (100) or more individual Requests of a substantially similar nature filed against Doro Mind by or with the assistance of the same law firm, group of law firms, or organizations, within a thirty (30) day period (or as soon as possible thereafter), JAMS shall (1) administer the arbitration demands in batches of 100 Requests per batch (plus, to the extent there are less than 100 Requests remaining, a final batch consisting of the remaining Requests); (2) appoint one arbitrator for each batch; and (3) provide for the resolution of each batch as a single consolidated arbitration with one set of filing and administrative fees due per side per batch, one procedural calendar, one hearing (if any) in a place to be determined by the arbitrator, and one final award ("<strong>Batch Arbitration</strong>").</p>
          <p className="mb-3">All parties agree that Requests are of a "substantially similar nature" if they arise out of or relate to the same event or factual scenario and raise the same or similar legal issues and seek the same or similar relief. To the extent the parties disagree on the application of the Batch Arbitration process, the disagreeing party shall advise JAMS, and JAMS will appoint a sole standing arbitrator to determine the applicability of the Batch Arbitration process ("<strong>Administrative Arbitrator</strong>"). In an effort to expedite resolution of any such dispute by the Administrative Arbitrator, the parties agree the Administrative Arbitrator may set forth such procedures as are necessary to resolve any disputes promptly. The Administrative Arbitrator's fees will be paid by Doro Mind.</p>
          <p>You and Doro Mind agree to cooperate in good faith with JAMS to implement the Batch Arbitration process including the payment of single filing and administrative fees for batches of Requests, as well as any steps to minimize the time and costs of arbitration, which may include: (1) the appointment of a discovery special master to assist the arbitrator in the resolution of discovery disputes; and (2) the adoption of an expedited calendar of the arbitration proceedings. This Batch Arbitration provision will in no way be interpreted as authorizing a class, collective and/or mass arbitration or action of any kind, or arbitration involving joint or consolidated claims under any circumstances, except as expressly set forth in this provision.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">10. [Section 13.10]</p>
          <p>All parties agree that Requests are of a "substantially similar nature" if they arise out of or relate to the same event or factual scenario and raise the same or similar legal issues and seek the same or similar relief. To the extent the parties disagree on the application of the Batch Arbitration process, the disagreeing party shall advise JAMS, and JAMS will appoint a sole standing arbitrator to determine the applicability of the Batch Arbitration process ("<strong>Administrative Arbitrator</strong>"). In an effort to expedite resolution of any such dispute by the Administrative Arbitrator, the parties agree the Administrative Arbitrator may set forth such procedures as are necessary to resolve any disputes promptly. The Administrative Arbitrator's fees will be paid by Doro Mind.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">11. [Section 13.11]</p>
          <p>You and Doro Mind agree to cooperate in good faith with JAMS to implement the Batch Arbitration process including the payment of single filing and administrative fees for batches of Requests, as well as any steps to minimize the time and costs of arbitration, which may include: (1) the appointment of a discovery special master to assist the arbitrator in the resolution of discovery disputes; and (2) the adoption of an expedited calendar of the arbitration proceedings. This Batch Arbitration provision will in no way be interpreted as authorizing a class, collective and/or mass arbitration or action of any kind, or arbitration involving joint or consolidated claims under any circumstances, except as expressly set forth in this provision.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">12. Thirty (30)-Day Right to Opt Out.</p>
          <p>You have the right to opt out of the provisions of this Arbitration Agreement by sending written notice of your decision to opt out to: Doro Mind Inc.: 418 Broadway, Suite #5249 Albany, NY 12207: Doro Mind Operations, within thirty (30) days after first becoming subject to this Arbitration Agreement. Your notice must include your name and address, the e-mail address you used to set up your Doro Mind account (if you have one), and an unequivocal statement that you want to opt out of this Arbitration Agreement. If you opt out of this Arbitration Agreement, all other parts of these Terms of Service will continue to apply to you. Opting out of this Arbitration Agreement has no effect on any other arbitration agreements that you may currently have, or may enter in the future, with us.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">13. Invalidity, Expiration.</p>
          <p>Except as provided in the subsection titled "Waiver of Class or Other Non-Individualized Relief," if any part or parts of this Arbitration Agreement are found under the law to be invalid or unenforceable, then such specific part or parts will be of no force and effect and will be severed and the remainder of the Arbitration Agreement will continue in full force and effect. You further agree that any Dispute that you have with Doro Mind as detailed in this Arbitration Agreement must be initiated via arbitration within the applicable statute of limitation for that claim or controversy, or it will be forever time-barred. Likewise, you agree that all applicable statutes of limitation will apply to such arbitration in the same manner as those statutes of limitation would apply in the applicable court of competent jurisdiction.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">14. Modification.</p>
          <p>Notwithstanding any provision in these Terms to the contrary, we agree that if Doro Mind makes any future material change to this Arbitration Agreement, it will notify you. Unless you reject the change within thirty (30) days of such change becoming effective by writing to Doro Mind at: 418 Broadway, Suite #5249 Albany, NY 12207 Attn: Doro Mind Operations, your continued use of the Services, including the acceptance of products and services offered on or through the Services, following the posting of changes to this Arbitration Agreement constitutes your acceptance of any such changes. Changes to this Arbitration Agreement do not provide you with a new opportunity to opt out of the Arbitration Agreement if you have previously agreed to a version of these Terms and did not validly opt out of arbitration. If you reject any change or update to this Arbitration Agreement, and you were bound by an existing agreement to arbitrate Disputes arising out of or relating in any way to your access to or use of the Services, any communications you receive, any products sold or distributed through the Services or the Agreement, the provisions of this Arbitration Agreement as of the date you first accepted these Terms (or accepted any subsequent changes to these Terms) remain in full force and effect. Doro Mind will continue to honor any valid opt-outs of the Arbitration Agreement that you made to a prior version of these Terms.</p>
        </div>

        {/* ── SECTION 14 ── */}
        <h2 className="text-base font-bold mt-10 mb-4" style={{ color: DARK }}>14. GENERAL.</h2>

        <div className="mb-5">
          <p className="font-semibold mb-2">1. App Stores.</p>
          <p>You acknowledge and agree that the availability of the Application and the Services is dependent on the third party from whom you received the Application license, <em>e.g.</em>, the Apple App Store or Google Play Store (an <strong>"App Store"</strong>). You acknowledge that the Agreement is between you and Doro Mind and not with the App Store. Doro Mind, not the App Store, is solely responsible for the Services, including the Application, the content thereof, maintenance, support services, and warranty therefor, and addressing any claims relating thereto (<em>e.g.</em>, product liability, legal compliance or intellectual property infringement). In order to use the Application, you must have access to a wireless network, and you agree to pay all fees associated with such access. You also agree to pay all fees (if any) charged by the App Store in connection with the Services, including the Application. You agree to comply with, and your license to use the Application is conditioned upon your compliance with, all terms of agreement imposed by the applicable App Store when using any Services, including the Application. You acknowledge that the App Store (and its subsidiaries) are third-party beneficiaries of the Agreement and will have the right to enforce it. You acknowledge that neither Apple nor Google (the "<strong>App Provider</strong>") has no obligation whatsoever to furnish any maintenance and support services with respect to the App Store-Sourced Application. In the event of any failure of the App Store-Sourced Application to conform to any applicable warranty, you may notify the App Provider, and the App Provider will refund the purchase price for the App Store-Sourced Application to you and to the maximum extent permitted by applicable law, the App Provider will have no other warranty obligation whatsoever with respect to the App Store-Sourced Application. As between Doro Mind and the App Provider, any other claims, losses, liabilities, damages, costs or expenses attributable to any failure to conform to any warranty will be the sole responsibility of Doro Mind. You and Doro Mind acknowledge that, as between Doro Mind and the App Provider, the App Provider is not responsible for addressing any claims you have or any claims of any third party relating to the App Store-Sourced Application or your possession and use of the App Store-Sourced Application, including, but not limited to: (a) product liability claims; (b) any claim that the App Store-Sourced Application fails to conform to any applicable legal or regulatory requirement; and (c) claims arising under consumer protection or similar legislation. You and Doro Mind acknowledge that, in the event of any third-party claim that the App Store-Sourced Application or your possession and use of that App Store-Sourced Application infringes that third-party's intellectual property rights, as between Doro Mind and an App Provider, First Party, not the App Provider, will be solely responsible for the investigation, defense, settlement and discharge of any such intellectual property infringement claim to the extent required by the Agreement. Without limiting any other terms of the Agreement, you must comply with all applicable third-party terms of agreement when using the App Store-Sourced Application.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">2. Assignment.</p>
          <p>The Agreement, and your rights and obligations hereunder, may not be assigned, subcontracted, delegated or otherwise transferred by you without Doro Mind's prior written consent, and any attempted assignment, subcontract, delegation, or transfer in violation of the foregoing will be null and void. Doro Mind may assign or transfer any rights or obligations under this Agreement without your prior written consent as part of a corporate reorganization, or upon a change of control, consolidation, merger, sale of all or substantially all of its business or assets.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">3. Force Majeure.</p>
          <p>Doro Mind shall not be liable for any delay or failure to perform resulting from causes outside its reasonable control, including, but not limited to, acts of God, war, terrorism, riots, embargos, acts of civil or military authorities, fire, floods, accidents, strikes or shortages of transportation facilities, fuel, energy, labor, or materials.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">4. Governing Law.</p>
          <p className="uppercase text-xs leading-relaxed">THE AGREEMENT AND ANY ACTION RELATED THERETO WILL BE GOVERNED AND INTERPRETED BY AND UNDER THE LAWS OF THE STATE OF NEW YORK, CONSISTENT WITH THE FEDERAL ARBITRATION ACT, WITHOUT GIVING EFFECT TO ANY PRINCIPLES THAT PROVIDE FOR THE APPLICATION OF THE LAW OF ANOTHER JURISDICTION. THE UNITED NATIONS CONVENTION ON CONTRACTS FOR THE INTERNATIONAL SALE OF GOODS DOES NOT APPLY TO THIS AGREEMENT. To the extent the parties are permitted under the Agreement to initiate litigation in a court, both you and Doro Mind agree that all claims and disputes arising out of or relating to the Agreement will be litigated exclusively in the state or federal courts located in New York, New York.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">5. Notice.</p>
          <p>Where Doro Mind requires that you provide an e-mail address, you are responsible for providing Doro Mind with your most current e-mail address. In the event that the last e-mail address you provided to Doro Mind is not valid, or for any reason is not capable of delivering to you any notices required/permitted by the Agreement, Doro Mind's dispatch of the e-mail containing such notice will nonetheless constitute effective notice. You may give notice to Doro Mind at the following address: 418 Broadway, Suite #5249 Albany, NY 12207. Such notice shall be deemed given when received by Doro Mind by letter delivered by a nationally-recognized overnight delivery service or first-class postage prepaid mail at the above address.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">6. Waiver.</p>
          <p>Any waiver or failure to enforce any provision of the Agreement on one occasion will not be deemed a waiver of any other provision or of such provision on any other occasion.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">7. Severability.</p>
          <p>If any portion of the Agreement is held invalid or unenforceable, that portion shall be construed in a manner to reflect, as nearly as possible, the original intention of the parties, and the remaining portions shall remain in full force and effect.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">8. International Users.</p>
          <p>The Site and other parts of the Services can be accessed from countries around the world and may contain references to services and content that are not available in your country. These references do not imply that Doro Mind intends to announce such services or content in your country. The Services are controlled and offered by Doro Mind from its facilities in the United States of America. Doro Mind makes no representations that the Services are appropriate or available for use in other locations. Those who access or use the Services from other countries do so at their own volition and are responsible for compliance with local law.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">9. Export Control.</p>
          <p>The Services may be subject to U.S. export control laws and may be subject to export or import regulations in other countries. You agree not to export, reexport, or transfer, directly or indirectly, any U.S. technical data acquired from Doro Mind, or any products utilizing such data, in violation of the United States export laws or regulations.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">10. Copyright/Trademark Information.</p>
          <p>Copyright &copy; 2024, Doro Mind Inc. All rights reserved. All trademarks, logos and service marks ("<strong>Marks</strong>") displayed on the Services are our property or the property of other third parties. You are not permitted to use these Marks without our prior written consent or the consent of such third party which may own the Marks. All goodwill generated from the use of any Doro Mind Marks will inure to Doro Mind's benefit.</p>
        </div>

        <div className="mb-5">
          <p className="font-semibold mb-2">11. Questions, Complaints, Claims.</p>
          <p>If you have any questions, complaints or claims with respect to the Services, please contact us at the contact information below. We will do our best to address your concerns. If you feel that your concerns have been addressed incompletely, we invite you to let us know for further investigation. In addition, in accordance with California Civil Code §1789.3, you may report complaints to the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs by contacting it in writing at 400 R Street, Sacramento, CA 95814, or by telephone at (800) 952-5210.</p>
        </div>

        <div className="mb-10">
          <p className="font-semibold mb-2">12. Entire Agreement.</p>
          <p>The Agreement is the final, complete and exclusive agreement of the parties with respect to the subject matter hereof and supersedes and merges all prior discussions between the parties with respect to such subject matter.</p>
        </div>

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

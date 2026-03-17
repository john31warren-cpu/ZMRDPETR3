import Link from "next/link";
import Footer from "components/layout/footer";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Website terms of use and terms and conditions for Workwearandprint.",
};

function RedText({ children }: { children: React.ReactNode }) {
  return <span className="text-red-600">{children}</span>;
}

export default function TermsPage() {
  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="border-b border-neutral-200 bg-neutral-900 px-4 py-12 md:px-6 md:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white md:text-5xl">
              Terms & Conditions
            </h1>
            <p className="text-lg text-neutral-300">
              Website terms of use and terms and conditions of sale. Please read
              these carefully before using our website or placing an order.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
          {/* Breadcrumb */}
          <nav
            className="mb-8 text-sm text-neutral-500"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <Link href="/help" className="hover:text-neutral-700">
              Help
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">Terms & Conditions</span>
          </nav>

          <div className="prose prose-neutral max-w-none space-y-12">
            {/* Website Terms of Use */}
            <section id="website-terms">
              <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Website Terms of Use
              </h2>
              <p className="mb-4 text-neutral-600">
                These terms of use apply to your access and use of our websites,{" "}
                <a
                  href="https://www.workwearandprint.co.uk"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  www.workwearandprint.co.uk
                </a>{" "}
                and stores.workwearandprint.co.uk (the &quot;Site&quot;). Please
                read these terms carefully. By continuing to use the Site, you
                agree to be bound by them. If you do not accept these terms, you
                should not visit or use the Site.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Other Terms and Conditions
              </h3>
              <p className="mb-4 text-neutral-600">
                In certain circumstances, additional terms and conditions may
                apply. For example, when you purchase products from us, our Terms and Conditions will apply and when you register to create
                a merchandise store to sell your designs, our Merchandise Stores
                Terms and Conditions will apply. All of our terms and conditions
                are clearly set out in the &quot;Terms and Conditions&quot; link
                at the bottom of the Site for you to access at any time.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Your personal details
              </h3>
              <p className="mb-4 text-neutral-600">
                It is important that you know exactly what personal details we
                collect from you and how we look after and use them, so we have
                set out full details in our Privacy Policy. You agree that any
                personal information you provide to us through the Site (or
                otherwise) is accurate and up to date.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Changes to these terms
              </h3>
              <p className="mb-4 text-neutral-600">
                We may change these terms at any time by updating them, so
                please ensure that you check them regularly. By using the Site
                after any changes have been made to these terms, you will be
                deemed to have accepted the amended terms.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Accessing the Site
              </h3>
              <p className="mb-4 text-neutral-600">
                Most of the areas of the Site are accessible without registering
                your details with us. However, if you want to save your designs
                on the Site or sell your designs as a merchandiser, you will need
                to register an account. If you register an account with us, you
                should ensure that your login details (including any user ID,
                password or other piece of information that forms part of or
                security measures) is treated as confidential and is not revealed
                to anyone else. Where you are using the Site in the course of
                your business, please ensure that only the people who need to use
                the Site on your behalf, have access to your account login
                details. Where you suspect that anyone else knows your login
                details or has used your account, please let us know straight away
                by calling{" "}
                <a
                  href="tel:08083048300"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  0808 304 8300
                </a>
                . We try to make the Site available 24 hours a day, but it is
                available free of charge and we do not guarantee that the Site or
                any content on it will always be available or that your use of
                the Site will be uninterrupted. You are responsible for making
                all necessary arrangements for accessing the Site. Access to the
                Site is granted on a temporary basis and we can change the
                arrangements for access to, deny access to, close or suspend part
                or the whole of the Site at any time, for any period of time, and
                for any reason without telling you beforehand and without
                liability.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Accuracy of the information on the Site
              </h3>
              <p className="mb-4 text-neutral-600">
                The information available on the Site has been published in good
                faith and we will do our best to ensure that it is accurate and
                up to date. However, occasionally, there may be errors in the
                information or it may be incomplete or out of date due to human
                error or circumstances beyond our control. Our Terms and Conditions set out your rights where prices are stated
                incorrectly and where any products you receive do not match the
                description provided on the Site. Any reviews or opinions posted
                on the Site are for information purposes only and should not be
                taken as recommendations or advice.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Computer viruses
              </h3>
              <p className="mb-4 text-neutral-600">
                We will try to ensure that the Site is free from viruses and
                other technically harmful material but unfortunately, due to the
                inherent risks associated with using the internet, we cannot
                guarantee this. Although we may carry out security measures for
                your protection, you acknowledge that it is your responsibility
                to carry out sufficient procedures and checks (including
                anti-virus and other security checks) to meet your needs.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Your right to use the Site
              </h3>
              <p className="mb-4 text-neutral-600">
                You may only use the Site for lawful purposes and in accordance
                with these terms of use. We are happy for you to print or
                download/save one copy of each page of the Site for your
                personal reference purposes and you may print or download/save any
                information we expressly make available for printing or
                downloading/saving (such as these terms of use) a reasonable
                number of times for your personal reference.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Links to the Site
              </h3>
              <p className="mb-4 text-neutral-600">
                You can create links to the Site but you should:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>only create links from websites owned by you;</li>
                <li>
                  only create the link in a way that is fair and lawful and does
                  not damage, cause likelihood of damage to, or take advantage of,
                  our reputation;
                </li>
                <li>
                  not suggest any form of association, approval or endorsement on
                  our part where none exists;
                </li>
                <li>
                  not imply that any content on the Site is your own or that you
                  are licensed to use it; and
                </li>
                <li>not frame the Site on any other site.</li>
              </ul>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Links to other websites
              </h3>
              <p className="mb-4 text-neutral-600">
                We may provide links to websites of third parties that we
                believe will be of interest and relevant to you. These links are
                provided solely for your convenience. If you use these links, you
                leave the Site. Each third party will have its own policies on
                how you can use their website, how they use your personal data
                and how they use cookies. Please read the privacy statement and
                other policies on any website you have accessed in this way. We
                have not reviewed all of these third party websites, they are
                not under our control and we are not responsible for and do not
                contribute to these websites. We are therefore not responsible
                for the content or reliability of such websites and we do not
                endorse the views expressed within them.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                What you cannot do with the Site
              </h3>
              <p className="mb-4 text-neutral-600">
                You must not copy, scrape, distribute, reproduce or modify any
                material printed or downloaded from the Site. You must not use
                any illustrations, photographs, video or audio sequences or any
                graphics from our website separately from any accompanying text,
                or remove any indications of ownership. Some of the material
                published on the Site (such as designs uploaded by our customers
                and displayed on the Site to demonstrate the types of products we
                create and sell) are not owned by us and you will need to obtain
                the consent of the owner before using any such material. You must
                not publish any copies of materials from the Site in any public
                forum (whether online or offline), or make any statements or take
                any actions that could result in liability for us. You must not,
                and must not attempt to, use the Site (including by uploading or
                submitting any designs, images or reviews):
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>to carry out or assist any unlawful or criminal activity;</li>
                <li>
                  to receive, access or transmit material which is defamatory,
                  obscene, offensive or sexually explicit or which contains or
                  promotes discrimination based on race, sex, religion,
                  nationality, disability, sexual orientation or age;
                </li>
                <li>
                  in any way that infringes any third party&apos;s intellectual
                  property rights or data protection or privacy rights and or
                  breaches any contractual duty or duty of confidence;
                </li>
                <li>
                  to be threatening or harassing to any other person or to cause
                  annoyance to, inconvenience or needless anxiety, upset, harm or
                  embarrassment to any other person;
                </li>
                <li>
                  to impersonate any person, or to misrepresent your identity or
                  affiliation with any person;
                </li>
                <li>
                  to access parts of our website that are not intended for
                  public use;
                </li>
                <li>
                  to access or monitor the Site or any of its content other than
                  using the Site&apos;s navigational structure or for any purpose
                  other than that expressly permitted in these terms;
                </li>
                <li>
                  to do anything which places an unreasonably large load on the
                  Site, or its supporting computer systems;
                </li>
                <li>
                  to attempt to disrupt or interfere with the Site in any way or
                  with another person&apos;s use of the Site, or use the Site as
                  a means of disrupting or interfering with other websites;
                </li>
                <li>
                  to probe, scan or test the vulnerability of the Site or any
                  network connected to it;
                </li>
                <li>
                  to willfully corrupt any data, documents or material available
                  on the Site or insert or knowingly or recklessly transmit or
                  distribute a virus, trojan horse, worm, logic bomb or other
                  material which is malicious or technologically harmful into our
                  network and computer systems so as to cause harm to the Site,
                  us or other users or which is likely to bring the Site or us
                  into disrepute;
                </li>
                <li>
                  to reproduce, duplicate, copy scrape, or re-sell any part of
                  our website in contravention of the provisions of these terms;
                </li>
                <li>
                  to access without authority, interfere with, damage or disrupt
                  any equipment, network or software on which the Site is stored
                  or which is used or owned by the Site or that of a third party;
                  or
                </li>
                <li>
                  to assist, encourage or permit any other person to do any of
                  the acts described above.
                </li>
              </ul>
              <p className="mb-4 text-neutral-600">
                All of the above are forbidden regardless of the means used and
                some of these acts constitute offences under the Computer
                Misuses Act 1990.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Intellectual property rights
              </h3>
              <p className="mb-4 text-neutral-600">
                Unless otherwise stated, we are the owner or licensee of all
                intellectual property rights in the Site and the material
                published on it (including the &quot;look and feel&quot; of the
                Site). These rights are protected by laws and treaties around the
                world. You retain all of your ownership rights in the material
                that you upload or submit to us via the Site for customisation of
                products (your &quot;Designs&quot;) (whether or not you order
                products from us). Where you save your Designs on the Site, you
                grant us a limited licence to store these Designs for you. We
                will not use the Designs in any other way unless you choose to
                place an order for products which incorporate the Designs. The
                Terms and Conditions set out your intellectual property
                rights should you order any products which incorporate the
                Designs and the Merchandise Storer Terms and Conditions set out
                your intellectual property rights where you sell your Designs
                through the Site.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Breach of these terms
              </h3>
              <p className="mb-4 text-neutral-600">
                If we think that you have breached these terms, we may take such
                action as we consider appropriate in the circumstances,
                including, but not limited to all or any of the following
                actions:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>we may remove or suspend the Site;</li>
                <li>
                  we may temporarily or permanently prevent you from using the
                  Site;
                </li>
                <li>we may issue a warning to you;</li>
                <li>
                  we may take legal proceedings against you (and may seek
                  reimbursement of any and all losses, damages, liabilities,
                  expenses and costs incurred by us as a result of your breach of
                  these terms on an indemnity (pound for pound) basis;
                </li>
                <li>
                  we may require that you return or destroy copies of materials
                  you have made in breach of these terms; and/or
                </li>
                <li>
                  we may disclose such information to law enforcement authorities
                  as we feel is necessary and, where the breach concerns a third
                  party&apos;s intellectual property rights, we may disclose your
                  details to any third party claiming that you have infringed
                  their intellectual property rights.
                </li>
              </ul>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                General
              </h3>
              <p className="mb-4 text-neutral-600">
                Neither we nor you will be responsible if we are unable to
                perform our obligations under the contract due to events which
                are genuinely beyond your or our reasonable control (as
                applicable). As far as is legally possible, these terms are
                governed by, and shall be interpreted in accordance with, English
                law. Where you are a consumer, the courts of England and Wales
                shall have non-exclusive jurisdiction over any claim arising
                from, or related to, your visit or use of the Site. In some
                circumstances the laws where you are domiciled may apply and the
                courts where you are domiciled may have jurisdiction. Where you
                visit the Site in the course of your business, the courts of
                England and Wales shall have exclusive jurisdiction.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                Information about us
              </h3>
              <p className="mb-4 text-neutral-600">
                The Site is operated by{" "}
                <RedText>
                  [Company name – to be updated]
                </RedText>
                , a company registered in England and Wales with company number{" "}
                <RedText>[03048427]</RedText>, whose registered office is at 1
                Pembroke Broadway, Camberley, GU15 3XD. Our VAT number is:{" "}
                <RedText>[GB677635487]</RedText>.
              </p>
            </section>

            {/* Terms and Conditions */}
            <section id="terms-of-sale">
              <h2 className="mb-6 text-2xl font-bold uppercase tracking-wide text-neutral-900">
                Terms and Conditions
              </h2>
              <p className="mb-4 text-neutral-600">
                These terms and conditions (the &quot;Terms&quot;), together
                with the Website Terms of Use, the Privacy Policy, and any
                documents referred to in these Terms, will apply to all orders
                placed with Workwearandprint (&quot;We&quot;, &quot;Us&quot;,
                &quot;Our&quot;) by any person or organisation (&quot;You&quot;,
                &quot;Your&quot;) for products (&quot;Products&quot;) on Our
                websites (currently at{" "}
                <a
                  href="https://www.workwearandprint.co.uk"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  www.workwearandprint.co.uk
                </a>{" "}
                (&quot;Website&quot;) and stores.workwearandprint.co.uk
                (&quot;Merchandise Stores Website&quot;) (together the
                &quot;Websites&quot;), over the telephone or by email. These
                policies and Terms will together form the &quot;Contract&quot;
                and will apply to the exclusion of all other terms (such as
                terms implied by trade or course of dealing). Please ensure that
                You have not relied on any statement, representation or comment
                made by Us in entering the Contract as these will not form part
                of the Contract. Please read the Terms carefully before You
                place any orders with Us as they explain important information
                about the basis on which We sell Products to You. You should
                print and save a copy of the Terms for Your records. By placing
                an order with Us, You agree to be bound by the Terms. If You do
                not accept the Terms, You should not order any Products from Us.
                We may change the Terms from time to time so please read the
                terms carefully each time You place an order with us.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                1. CONTRACT FORMATION
              </h3>
              <p className="mb-4 text-neutral-600">
                To purchase Products through the Websites, the process is as
                follows:
              </p>
              <ol className="mb-4 list-inside list-decimal space-y-2 text-neutral-600">
                <li>
                  You must select the Products you wish to customise (for the
                  Website) or order and add them to Your basket;
                </li>
                <li>
                  when you choose to go to the checkout, You will be guided
                  through the checkout process. If you want to correct any errors
                  You have made, you can do so during this process and We
                  encourage You to check carefully as You will be unable to make
                  changes to Your order once submitted;
                </li>
                <li>
                  Your order is placed when You click on the &quot;Confirm order
                  & Pay&quot; button at the end of the checkout process;
                </li>
                <li>
                  an automated message will appear on the Website immediately
                  after You have placed Your order. This is not an acceptance of
                  Your order;
                </li>
                <li>
                  We will send You an email acknowledging Your order. Your order
                  has still not been accepted at this point;
                </li>
                <li>
                  We will then send You an email confirming that We accept Your
                  order (&quot;Acceptance Email&quot;). At this point, a binding
                  contract is formed between You and Us save that Our acceptance
                  will be conditional on receiving full payment for the Products
                  in accordance with clause 5.5. We may need to accept Your
                  order in instalments (for example, where You have ordered
                  personalised t-shirts and personalised jumpers and the latter is
                  not in stock). We do this to ensure that We can deliver
                  Products to You as quickly as possible. Each instalment will
                  constitute a separate contract, formed when We send You an
                  Acceptance Email for that instalment, subject to us receiving
                  full payment for the Products in accordance with clause 5.5;
                  and
                </li>
                <li>
                  We will send You a further email when We are ready to despatch
                  Your Products.
                </li>
              </ol>
              <p className="mb-4 text-neutral-600">
                The contract will be concluded in English.
              </p>
              <p className="mb-4 text-neutral-600">
                You can also order Products by telephone or email. Any such
                telephone or email orders shall constitute an offer by You to
                purchase Products on these Terms. Orders cannot be accepted over
                the phone. Your order will only be accepted when We send You an
                Acceptance Email.
              </p>
              <p className="mb-4 text-neutral-600">
                If We are unable to supply You with a Product, for example
                because that Product is not in stock or no longer available, We
                will inform You of this by email or telephone and We will not
                process Your order.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                2. PERSONALISATION OF PRODUCTS
              </h3>
              <p className="mb-4 text-neutral-600">
                This clause 2 will only apply to the extent that You use the
                Website to personalise Products.
              </p>
              <p className="mb-4 text-neutral-600">
                By uploading or submitting any material (including an image,
                design, logo or word/phrase) (&quot;Artwork&quot;) to
                personalise a Product on the Website, You confirm that You have
                the right to do so and that the Artwork does not infringe the
                rights of any other person or entity. If You are a business
                customer, You shall fully indemnify Us on demand and hold Us
                harmless against any claim, costs, losses and expenses (including
                legal fees) that arise out of a claim that the Artwork infringes
                the rights of any third person.
              </p>
              <p className="mb-4 text-neutral-600">
                You must not upload or submit any Artwork for customising a
                Product on the Website that:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>
                  is inaccurate, defamatory, obscene, offensive, indecent,
                  pornographic, abusive, blasphemous, hateful, threatening,
                  inflammatory, in breach of privacy or which may cause
                  annoyance, upset, anxiety, embarrassment or inconvenience to
                  any other person;
                </li>
                <li>
                  discriminates based on race, sex, religion, nationality,
                  disability, sexual orientation or age;
                </li>
                <li>
                  attempts to deceive any person or be used to impersonate any
                  person, or to misrepresent Your identity or relationship with
                  any person;
                </li>
                <li>
                  gives the impression that it originates from Us, if this is
                  not the case;
                </li>
                <li>
                  includes any data relating to another person that personally
                  identifies them, such as their address, telephone number, or
                  email address, without their express approval. By uploading or
                  submitting any such content, You agree that You have obtained
                  this approval;
                </li>
                <li>
                  supports, promotes or assists violence or any unlawful act; or
                </li>
                <li>
                  infringes anyone&apos;s rights (including intellectual
                  property rights). In particular, You must ensure that You
                  either own the copyright in any Artwork that You upload or
                  submit or that You are fully licenced by the copyright owner to
                  use the Artwork on the Product, that You are not infringing
                  any third party&apos;s trademark (whether registered or not),
                  or breaching any duty of confidentiality to any third party.
                </li>
              </ul>
              <p className="mb-4 text-neutral-600">
                These conditions are known as Our &quot;Personalisation
                Standards&quot; and We will have the right to refuse to process
                Your order or to terminate Our Contract with You (without
                liability to the extent that You are a business customer) if We
                believe that You have not adhered to the Personalisation
                Standards.
              </p>
              <p className="mb-4 text-neutral-600">
                By uploading or submitting Artwork on the Website You grant Us a
                licence, at no cost, to use, reproduce, adapt, and publicise that
                Artwork (and allow any third party who assists Us to do so too)
                for the purpose of performing Our obligations and exercising Our
                rights under the Contract and to enable us to advertise Our
                Products and services to the public. Please note that this
                includes the right to modify the Artwork in order to conform it
                to the requirements of the Product You have ordered.
              </p>
              <p className="mb-4 text-neutral-600">
                You will have no rights in the digitalised Artwork files which we
                create when You upload or submit Artwork on to the Website. These
                files are created purely to enable Us to apply the Artwork to
                Products (i.e. they contain print or embroidery patterns) and We
                will not use the Artwork files except to the extent required to
                comply with Our obligations to You under the Contract. We will
                own all rights in such Artwork files and You have no rights or
                interests in such files.
              </p>
              <p className="mb-4 text-neutral-600">
                We will endeavour to reproduce the colours of the Artwork with
                the print colours / embroidery cotton colours on the Products as
                closely as possible. We will choose the closest colour match
                possible but We are unable to guarantee that the colours will be
                an exact reproduction of the Artwork. All personalisation of
                Products (&quot;Personalisations&quot;) are completed by hand. As
                such, We will endeavour to position the Artwork on the Product
                exactly as You have designed it on the Website but We are unable
                to guarantee that the positioning will be an exact reproduction
                of Your Product design. You will not be able to reject or return
                Products on these grounds except to the extent that You feel that
                the Product no longer materially conforms to its Description in
                accordance with clause 8.
              </p>
              <p className="mb-4 text-neutral-600">
                Where You choose to personalise a Product with Artwork, the
                quality of the Personalisation will be dependent on the quality
                of the Artwork We receive. Images may be uploaded in jpeg, jpg,
                gif, bmp, ai, eps, ps, pdf, png, psd, svg, tiff and tif format.
                Any other format such as Word documents cannot be accepted. The
                maximum upload size is 50mb. We recommend that all Artwork is at
                least 300 DPI (Dots Per Inch) but We will endeavour to contact
                You if We feel that the Artwork quality would not give a good
                end result. If We do so, You will be given the opportunity to
                upload/submit a new version of the Artwork or to confirm that
                You are happy for Us to proceed with the original Artwork. If We
                cannot contact You, We may proceed with Your order, or wait until
                We receive a response from You (at Our discretion). We will not
                be responsible and/or liable where the Artwork is poor quality
                and therefore the end Product (so far as the reproduction of the
                Artwork is concerned) is not of a high standard, regardless of
                whether We have contacted You or not. You will not be able to
                reject or return Products on the basis of the quality of the
                Personalisation where the Artwork You uploaded or submitted to Us
                was not of satisfactory quality.
              </p>
              <p className="mb-4 text-neutral-600">
                We use several print processes for Personalisation (e.g. DTG
                printing, vinyl printing and screen printing). We will decide the
                most appropriate print process for Your order based on Your
                Artwork and the Product ordered (as the results produced by the
                different print processes vary depending on the material they are
                used on) and You will have no right to reject the Products on
                the basis of the print process used.
              </p>
              <p className="mb-4 text-neutral-600">
                We aim to provide You with a quick, high-quality personalisation
                service. Please double-check Your order on screen to ensure that
                all the details are correct before submitting Your order as once
                it has been submitted, You will be unable to make changes. It is
                up to You to ensure that any material You have uploaded/submitted
                for inclusion on a Product is correct, and (for example) spelt
                correctly. If You notice a mistake with Your order in Your
                acknowledgement email, You can contact Us on{" "}
                <a
                  href="tel:08083048300"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  0808 304 8300
                </a>{" "}
                but We cannot guarantee that We will be able to amend Your order
                at this stage.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                3. DELIVERY
              </h3>
              <p className="mb-4 text-neutral-600">
                We will deliver the Products to the address specified by You when
                placing Your order (the &quot;Delivery Address&quot;) so long as
                You provide a valid address for delivery. The delivery method We
                use may depend on the Delivery Address and the number of
                Products You order and delivery practices may vary from one
                carrier to another.
              </p>
              <p className="mb-4 text-neutral-600">
                If You choose to take advantage of Our express dispatch offer
                (if available), You will be subject to the express dispatch
                terms set out on:{" "}
                <Link
                  href="/express-dispatch"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  https://www.workwearandprint.co.uk/express-dispatch
                </Link>
                . Please read these terms carefully and ensure that You are happy
                with them before choosing the express dispatch option.
              </p>
              <p className="mb-4 text-neutral-600">
                We aim to deliver Products within the indicative timescales
                shown on the Website. However, time is not of the essence for
                delivery or performance and, except in respect of guaranteed
                express dispatch, all delivery dates specified on the Website and
                in any correspondence are estimates only. This means that We will
                not be responsible if Products are delivered outside of those
                times and We will not be liable for the consequences of any
                delay. If We are unable to deliver the Products within the
                indicated timescale, We will use reasonable efforts to let You
                know and give You an amended delivery estimate. Where You
                select express dispatch and We are unable to deliver Products in
                accordance with the times given, You can ask Us to refund the
                delivery charge. If You are a business customer, this will be
                Your only remedy. We strongly advise that You order Products well
                in advance of the date by which they are required.
              </p>
              <p className="mb-4 text-neutral-600">
                We will notify You by email when the Products are dispatched to
                let You know what date the Products will be delivered. The
                carrier will then be in touch with more detailed delivery
                information. You need to ensure that if You are not available to
                take delivery of the Products at the time the carrier specifies,
                you rearrange delivery with the carrier (e.g. so that the
                Products are delivered the next day or to a neighbour).
              </p>
              <p className="mb-4 text-neutral-600">
                If the carrier is unable to deliver the Products to You We
                reserve the right to charge You for the cost of redelivering the
                Products (at the same price as the original delivery method). If
                We do so, You will need to pay this redelivery cost before We
                will deliver the Products.
              </p>
              <p className="mb-4 text-neutral-600">
                Please take care of the Products when You receive them. The
                Products will be at Your risk from the time of delivery.
              </p>
              <p className="mb-4 text-neutral-600">
                If You order more than one Product, We may deliver the Products
                in multiple instalments.
              </p>
              <p className="mb-4 text-neutral-600">
                If You are a business customer and We fail to deliver the
                Products, Our liability will be limited to a full refund of the
                price paid under the Contract for the Products (inclusive of all
                additional costs paid by You in accordance with clause 5) and the
                delivery costs.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                4. INTERNATIONAL DELIVERY
              </h3>
              <p className="mb-4 text-neutral-600">
                We deliver to the countries listed on{" "}
                <Link
                  href="/delivery"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  https://www.workwearandprint.co.uk/delivery
                </Link>
                .
              </p>
              <p className="mb-4 text-neutral-600">
                If You order Products from Our website for international
                delivery, Your order may be subject to import duties and taxes
                which are applied when the delivery reaches that destination. We
                have no control over these charges and We cannot predict their
                amount. You will be responsible for payment of any such import
                duties and taxes. Please contact Your local customs office for
                further information before placing an order for international
                delivery.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                5. PRICE
              </h3>
              <p className="mb-4 text-neutral-600">
                The price of the Products are as published on the Website when We
                receive Your order. As We primarily sell our Products on the
                Website to businesses, prices are displayed exclusive of VAT but
                You can choose to view all prices inclusive of VAT by selecting
                this option at the top of the homepage. If You do not change the
                price settings, VAT will be added to Your order at the checkout.
                Prices on the Merchandise Store Website are inclusive of VAT. All
                prices are in pounds sterling. Delivery charges are shown
                separately. All applicable delivery charges are as stated on the
                Website (and shown on the final checkout page for Your order) or
                as specified over the telephone or by email at the time You
                place Your order.
              </p>
              <p className="mb-4 text-neutral-600">
                The following charges will also apply to Your order in addition
                to the price of the Products where You order personalised
                Products on the Website:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>
                  a one-time setup charge for each new Artwork uploaded or
                  submitted onto the Website for customising Products. The cost
                  will be determined by the type of Artwork You wish to use (i.e.
                  printed text, embroided text, printed logo or embroided logo);
                </li>
                <li>
                  a charge for the application of the Artwork onto each Product
                  (i.e. the cost of Personalisation). The cost will depend on the
                  total number of Artworks to be applied to Your order as a
                  whole (i.e. the number of Artworks to be applied to each
                  Product times by the number of Products purchased); and
                </li>
                <li>
                  a fast production charge where You select the fast production
                  option for Your order.
                </li>
              </ul>
              <p className="mb-4 text-neutral-600">
                These charges will be shown separately on the checkout page on
                the Website or will be specified clearly by Us on the telephone
                or by email. We estimate the cost of the Personalisation on the
                basis of normal customer requirements, e.g. that the Artwork
                will not be unusually large or require an unusually large amount
                of stitches for embroidery. Where it comes to Our attention that
                Personalisation is not in accordance with normal customer
                requirements, We reserve the right to refuse Your order or (if
                You are a business customer) to cancel the Contract without
                liability. We will notify You if this situation arises.
              </p>
              <p className="mb-4 text-neutral-600">
                Prices for the Products may change from time to time, but changes
                will not affect any order You have already placed.
              </p>
              <p className="mb-4 text-neutral-600">
                We sell a large number of Products and it is possible that some
                of Our Products may be incorrectly priced on the Websites. If We
                discover an error in the price of the Products You have ordered,
                We will contact You to inform You of this error and We will
                cancel Your order. If You are happy to order the Products at the
                correct amended price, please place a new order for the
                Products. We will refund any payment You have already made If We
                are unable to contact You using the contact details provided
                during the ordering process within 7 days of discovering the
                pricing error, We will treat the order as cancelled and notify
                You by email. Please note that if the pricing error is obvious
                and unmistakeable and could have reasonably been recognised by
                You as a mispricing, We do not have to provide the Products to
                You at the incorrect (lower) price.
              </p>
              <p className="mb-4 text-neutral-600">
                We accept payment by Visa, Visa Delta, Visa Electron, Mastercard,
                Maestro, PayPal, cheque or by BACS. Please be aware that Our
                acceptance of Your order is conditional on receiving full payment
                for the Products and therefore We will not process Your order
                until payment has been received. Where You pay by debit or
                credit card or PayPal, full payment will be taken at the time of
                placing Your order. Taking payment does not constitute
                acceptance of Your order and Your order will only be accepted in
                accordance with clause 1.1(f).
              </p>
              <p className="mb-4 text-neutral-600">
                This clause 5.6 is an exception to the payment requirements in
                clause 5.5 and will apply to business customers only. We may
                agree to provide You with Products on credit terms. The terms of
                any credit agreement must be agreed in writing between You and
                Us prior to Us sending an Acceptance Email in order for such
                credit terms to apply to the Contract. Payment shall be made to
                the bank account nominated in writing by Us. Time of payment is
                of the essence.
              </p>
              <p className="mb-4 text-neutral-600">
                If You fail to make any payment due to Us under the Contract by
                the due date for payment, You shall pay interest on the overdue
                amount at the rate of 3.5% above Barclays Bank PLC&apos;s base
                rate from time to time. Such interest will accrue on a daily
                basis from the due date until actual payment of the overdue
                amount, whether before or after judgment.
              </p>
              <p className="mb-4 text-neutral-600">
                You shall pay all amounts due under the Contract in full without
                setting off or deducting any amount owed by Us to You from the
                amount (except where this is a legal requirement).
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                6. DISCOUNTS AND OFFERS
              </h3>
              <p className="mb-4 text-neutral-600">
                We may offer discounts from time to time at Our discretion. All
                discounts and offers are subject to the relevant Products being
                available to Us and in stock when We accept Your order.
              </p>
              <p className="mb-4 text-neutral-600">
                We will always stipulate an expiry date for a discount or offer
                and to qualify Your order must have been accepted by the relevant
                expiry date to benefit from the discount or offer.
              </p>
              <p className="mb-4 text-neutral-600">
                We reserve the right to amend or terminate the discount or offer
                where circumstances outside of Our control make this necessary.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                7. CANCELLATION
              </h3>
              <p className="mb-4 text-neutral-600">
                You do not have a legal right to cancel Your order where You
                have ordered personalised Products or where You order Products
                as a business customer. The Products on the Merchandise Stores
                Website are deemed to be personalised products as they are made
                on a bespoke basis and have been designed as personalised
                products by merchandisers.
              </p>
              <p className="mb-4 text-neutral-600">
                Where You are a consumer and place an order for blank Products
                (i.e. Products that You choose not to personalise on the
                Website), You have a legal right to cancel Your order without
                giving any reason at any point within 14 days of the day after
                You receive the Products. Please note that in order to offer You
                a fast delivery service, Products are often despatched within
                hours of Us receiving Your order. Therefore, unless You exercise
                Your right to cancel immediately after placing Your order, it is
                unlikely that We will be able to stop Your order from being
                picked from our warehouse and despatched to the carrier, and You
                may need to exercise Your right to cancel in the same way as if
                You were to do so on receiving the Products. To cancel:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>
                  You must let Us know that You wish to cancel by contacting Us
                  to tell Us using any of Our contact details set out in
                  paragraph 13. You should keep evidence of having given notice
                  of cancellation, such as an e-mail receipt or fax confirmation
                  report; and
                </li>
                <li>
                  You must return any Products delivered to You to Us (at Your
                  own risk and cost) within 14 days of notifying Us that You wish
                  to cancel by sending them (by recorded delivery or courier) to:
                  <br />
                  <strong>Returns Department</strong>
                  <br />
                  1 Pembroke Broadway, Camberley, GU15 3XD
                  <br />
                  The Products must be returned unused with the original
                  packaging.
                </li>
              </ul>
              <p className="mb-4 text-neutral-600">
                Where You choose to cancel Your order under clause 7.2, We will
                ordinarily refund the full purchase price of the Products
                together with the standard delivery charge paid within 14 days
                of receiving the returned Products or proof of postage of the
                same. If You chose to pay extra for express delivery, We will
                only refund the cost of standard delivery. Please note that if
                You only want to return some Products but keep the rest of Your
                order, You may not be entitled to a refund of the delivery
                charge and You will only ever be entitled to a refund of the
                delivery charge that specifically relates to the cancelled
                Product(s). For example, if You paid £5 in delivery charges but
                You would have paid £4 for delivery if the cancelled Product had
                not been ordered, You will only be entitled to a refund of £1 in
                respect of the delivery charge paid. You must take care of the
                Products before You return them to Us. We may reduce the amount
                We refund to You if You use them, damage them, or otherwise do
                something beyond what is reasonably necessary to examine them
                that reduces their resale value.
              </p>
              <p className="mb-4 text-neutral-600">
                We will not be obliged to give You a refund if We do not receive
                the cancelled goods back so We recommend that whenever You return
                a cancelled Product to Us, You do so either by recorded delivery
                or courier so that You have proof of posting.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                8. FAULTY PRODUCTS
              </h3>
              <p className="mb-4 text-neutral-600">
                We warrant that the Products that We supply will materially
                comply with the main characteristics stated in their Product
                description on the Website (including the brand, colour,
                measurements, style and material of the Products) (the
                &quot;Description&quot;). Please note that Colours and
                appearances of Products and Artwork on computer, tablet or
                mobile device screens may vary slightly and may not accurately
                reflect the Products or the Artwork delivered. Any slight
                variations in the colour of the Products (including slight
                variations in the colour of Artworks) will not count as a
                material deviation from the Description. Please also make sure
                that You are happy with the measurements given on the Website for
                Products before You place Your order as sizes differ between
                brands and a problem with the size of Products will not count as
                a defect or fault unless the Products differ materially from
                the sizes given in the Description.
              </p>
              <p className="mb-4 text-neutral-600">
                If You are not happy with the quality of a Product, feel that
                there is a fault with a Product, or believe that a Product does
                not materially comply with its Description, please contact Our
                customer services team on{" "}
                <a
                  href="tel:08083048300"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  0808 304 8300
                </a>{" "}
                or by submitting an enquiry on the &apos;Contact Us&apos; form
                of the Website. We will inspect the Product and if We accept
                that there is a default, fault or material variation from the
                Description We will either replace it or refund the full
                purchase price for the Product (including any delivery charge,
                the extra charges set out in clause 5.2 and Your cost of
                returning the Products to Us). Your right to a refund or
                replacement will be conditional on the defect or fault not
                having been caused by usual wear and tear, deliberately or
                accidentally, or by Your negligence and that the Product has not
                been misused, altered or repaired without Our approval and is
                subject to You returning the Product to Us at the address set
                out in clause 7.2(b) within a reasonable period.
              </p>
              <p className="mb-4 text-neutral-600">
                If, on inspecting the Product, We find that there is no defect,
                fault or material deviation from the Description, Your right to
                receive a refund is limited to Your legal right to cancel as set
                out in clause 7.2 (if applicable). We will contact You to let You
                know if this is the case and You will be required to collect the
                Product or pay for Us to re-deliver the Product.
              </p>
              <p className="mb-4 text-neutral-600">
                Any refund or replacement under this clause 8 will be issued as
                soon as possible and in any case within 30 (thirty) days of You
                returning the Product to Us.
              </p>
              <p className="mb-4 text-neutral-600">
                Whenever You return a Product to Us because You believe it is
                faulty, defective or does not comply materially with its
                Description We ask that You do so either by recorded delivery or
                courier so that You have proof of posting. We will not be
                responsible for any Product that is lost or damaged in the post.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                9. OUR LIABILITY
              </h3>
              <p className="mb-4 text-neutral-600">
                This clause 9 will apply to business customers only.
              </p>
              <p className="mb-4 text-neutral-600">
                Nothing in these Terms will limit or exclude Our liability for:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>death or personal injury caused by our negligence;</li>
                <li>fraud or fraudulent misrepresentation; or</li>
                <li>
                  breach of the terms implied by section 12 of the Sale of Goods
                  Act 1979 (title and quiet possession).
                </li>
              </ul>
              <p className="mb-4 text-neutral-600">
                Neither We nor You will have any claim for innocent or negligent
                misrepresentation or negligent misstatement based on any
                statement in this Contract.
              </p>
              <p className="mb-4 text-neutral-600">
                Subject to clause 9.1, We will, under no circumstances, be
                liable to You, whether in contract, tort (including negligence),
                breach of statutory duty, or otherwise, arising under or in
                connection with the Contract for:
              </p>
              <ul className="mb-4 list-inside list-disc space-y-1 text-neutral-600">
                <li>any loss of profits, sales, business, or revenue;</li>
                <li>loss or corruption of data, information or software;</li>
                <li>loss of business opportunity;</li>
                <li>loss of anticipated savings;</li>
                <li>loss of goodwill; or</li>
                <li>any indirect or consequential loss.</li>
              </ul>
              <p className="mb-4 text-neutral-600">
                Subject to clause 9.1, Our total liability to You in respect of
                all losses arising under or in connection with the Contract,
                whether in contract, tort (including negligence), breach of
                statutory duty, or otherwise, shall in no circumstances exceed
                the total amount paid under the Contract.
              </p>
              <p className="mb-4 text-neutral-600">
                Except as expressly stated in these Terms, We do not give any
                representation, warranties or undertakings in relation to the
                Products. Any representation, condition or warranty which might
                be implied or incorporated into these Terms by statute, common
                law or otherwise is excluded to the fullest extent permitted by
                law. In particular, We will not be responsible for ensuring
                that the Products are suitable for Your (or Your
                business&apos;) purposes.
              </p>
              <p className="mb-4 text-neutral-600">
                You agree that You will not have any claim for innocent or
                negligent misrepresentation or negligent misstatement based on
                any statement in the Contract.
              </p>
              <p className="mb-4 text-neutral-600">
                You shall fully indemnify Us on demand against any claim, costs,
                losses (including loss of profit), and expenses (including legal
                fees) whether arising in contract, tort (including negligence),
                breach of statutory duty, misrepresentation or otherwise that
                arise out of Your breach of any of Your obligations under the
                Contract.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                10. EVENTS OUTSIDE OUR CONTROL
              </h3>
              <p className="mb-4 text-neutral-600">
                We will not be liable to You for any delay or failure in the
                performance of Our obligations under the Contract to the extent
                that such delay or failure results from circumstances, acts or
                events beyond Our reasonable control, including without
                limitation, traffic, weather, war, terrorism, riots, civil
                unrest, fire, flood or other acts of God, industrial action,
                strikes or lock-outs, failure or delay of supplies of power,
                fuel, transport, equipment or other goods or services for which a
                substitute is not available (an &quot;Event Outside Of Our
                Control&quot;).
              </p>
              <p className="mb-4 text-neutral-600">
                If an Event Outside Of Our Control takes place that affects Our
                ability to perform Our obligations under the Contract, We will
                contact You as soon as reasonably practicable and Our obligations
                under the Contract will be suspended and the time for performance
                of Our obligations will be extended for the duration of the
                Event Outside Of Our Control.
              </p>
              <p className="mb-4 text-neutral-600">
                You may cancel a Contract in respect of the Products delayed or
                not deliverable as a result of an Event Outside Of Our Control
                which has continued for more than 30 days. To cancel please
                contact Us. If You opt to cancel, We will refund the price You
                have paid for the affected Products, including any delivery
                charges and other charges specified in clause 5.2.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                11. VARIATION
              </h3>
              <p className="mb-4 text-neutral-600">
                Every time We accept an order from You, the Terms in force at the
                time of You placing Your order will apply to the Contract
                between You and Us.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                12. OTHER IMPORTANT TERMS
              </h3>
              <p className="mb-4 text-neutral-600">
                We may transfer Our rights and obligations under the Contract to
                another organisation. You may only transfer Your rights or
                obligations under the Contract to another person if We agree in
                writing.
              </p>
              <p className="mb-4 text-neutral-600">
                The Contract is between You and Us. No other person will have
                any rights to enforce any of its terms.
              </p>
              <p className="mb-4 text-neutral-600">
                Each of the clauses of the Terms operates separately. If any
                court or relevant authority decides that any of them are unlawful,
                the remaining clauses will remain in full force and effect.
              </p>
              <p className="mb-4 text-neutral-600">
                If We fail to insist that You perform any of Your obligations
                under the Contract, or if We do not enforce Our rights against
                You, or if We delay in doing so, that will not mean that We have
                waived Our rights against You and will not mean that You do not
                have to comply with those obligations. If We do waive a default
                by You, We will only do so in writing, and that will not mean
                that We will automatically waive any later default by You.
              </p>
              <p className="mb-4 text-neutral-600">
                The Contract is governed by the laws of England and Wales. To
                the extent that You are a business customer, You agree to submit
                to the exclusive jurisdiction of the courts of England and
                Wales. To the extent that You are a consumer, You agree to submit
                to the non-exclusive jurisdiction of the courts of England and
                Wales. This means that You can bring a claim in Your country of
                residence and You may be able to apply the law of Your own
                country to the Contract.
              </p>
            </section>

            <section>
              <h3 className="mb-4 text-xl font-bold text-neutral-900">
                13. INFORMATION ABOUT US
              </h3>
              <p className="mb-4 text-neutral-600">
                We are{" "}
                <RedText>[Company name – to be updated]</RedText>, an English
                company registered in England and Wales (company number{" "}
                <RedText>[03048427]</RedText>) at 1 Pembroke Broadway, Camberley,
                GU15 3XD, and trading from 1 Pembroke Broadway, Camberley, GU15
                3XD.
              </p>
              <p className="mb-4 text-neutral-600">
                You may contact Us by telephone on{" "}
                <a
                  href="tel:08083048300"
                  className="text-amber-600 underline hover:text-amber-500"
                >
                  0808 304 8300
                </a>{" "}
                at any time between 8am and 6pm, Monday to Friday, by e-mail to{" "}
                <RedText>[customer.support@workwearandprint.co.uk – to be confirmed]</RedText>
                , by fax on{" "}
                <RedText>[+44 161 877 6259 – to be confirmed]</RedText> or by
                using the enquiries form on the &apos;Contact Us&apos; section of
                the Website. Whilst We hope You will not need to, You can use
                these contact details if You wish to make a complaint.
              </p>
            </section>
          </div>

          {/* Back to help */}
          <div className="mt-16 border-t border-neutral-200 pt-8">
            <Link
              href="/help"
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 transition-colors hover:text-amber-500"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              Back to Help Centre
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

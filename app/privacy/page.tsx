export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#04060a] py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Privacy Policy</h1>
          <p className="text-gray-500">Last updated: June 2026</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">1. Introduction</h2>
          <p className="text-gray-600 dark:text-gray-400">
            FreelancerOS (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or &quot;Company&quot;) operates the FreelancerOS website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service and the choices you have associated with that data.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">2. Information Collection and Use</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We collect several different types of information for various purposes to provide and improve our service.
          </p>
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Personal Data:</h3>
              <p className="text-gray-600 dark:text-gray-400">
                While using our service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you (&quot;Personal Data&quot;). This may include:
              </p>
              <ul className="list-disc list-inside space-y-1 mt-2 text-gray-600 dark:text-gray-400">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Cookies and Usage Data</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Usage Data:</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We may also collect information on how the service is accessed and used (&quot;Usage Data&quot;). This may include information such as your computer&apos;s Internet Protocol address (e.g. IP address), browser type, browser version, the pages you visit, the time and date of your visit, and other diagnostic data.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">3. Use of Data</h2>
          <p className="text-gray-600 dark:text-gray-400">
            FreelancerOS uses the collected data for various purposes:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li>To provide and maintain the service</li>
            <li>To notify you about changes to our service</li>
            <li>To provide customer care and support</li>
            <li>To gather analysis or valuable information so that we can improve the service</li>
            <li>To monitor the usage of the service</li>
            <li>To detect, prevent and address technical issues</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">4. Security of Data</h2>
          <p className="text-gray-600 dark:text-gray-400">
            The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">5. Changes to This Privacy Policy</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date at the top of this Privacy Policy.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">6. Contact Us</h2>
          <p className="text-gray-600 dark:text-gray-400">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            Email: support@freelanceros.app
          </p>
        </section>
      </div>
    </div>
  );
}


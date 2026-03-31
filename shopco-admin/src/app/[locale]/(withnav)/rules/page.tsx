import FooterWithNewsletter from "@/components/footer";
import Navbar from "@/components/layout/header/navbar";

export default function Rules() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-satoshi">
      <Navbar />
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            📜 Admin Rules & Guidelines
          </h1>
          
          <div className="space-y-8">
            <section className="border-l-4 border-blue-500 pl-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🚀 Product Management Rules</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  All products must have accurate descriptions and clear pricing
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Product images must be high-quality and relevant
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Categories must be assigned correctly for proper organization
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Price changes must be justified and documented
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Out-of-stock products should be temporarily disabled
                </li>
              </ul>
            </section>

            <section className="border-l-4 border-green-500 pl-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">🛡️ Security Protocols</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Never share admin credentials with unauthorized personnel
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Use strong passwords and enable two-factor authentication
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Regular security audits must be conducted monthly
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Monitor for suspicious activities and report immediately
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Backup data regularly to prevent loss
                </li>
              </ul>
            </section>

            <section className="border-l-4 border-purple-500 pl-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">👥 User Management Policies</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Admin privileges are granted on a need-to-know basis
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  User data must be handled with strict confidentiality
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Regular review of admin access levels required
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Immediate revocation of access for terminated employees
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Maintain audit logs for all admin activities
                </li>
              </ul>
            </section>

            <section className="border-l-4 border-yellow-500 pl-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Content Moderation Guidelines</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  All user-generated content must be reviewed within 24 hours
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Inappropriate content must be removed immediately
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Maintain consistency in content approval standards
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Document all moderation actions for transparency
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Follow community guidelines without exceptions
                </li>
              </ul>
            </section>

            <section className="border-l-4 border-red-500 pl-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">⚡ Emergency Procedures</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  System outages must be reported within 15 minutes
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Data breaches require immediate escalation
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Maintain communication channels during emergencies
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Follow incident response protocols strictly
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Post-incident reports must be filed within 48 hours
                </li>
              </ul>
            </section>

            <section className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-yellow-800 mb-4">🚫 Strictly Prohibited Actions</h2>
              <ul className="space-y-3 text-yellow-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <strong>NEVER</strong> modify production data without proper authorization
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <strong>NEVER</strong> share sensitive information via unsecured channels
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <strong>NEVER</strong> bypass security protocols for convenience
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <strong>NEVER</strong> ignore system alerts or warnings
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  <strong>NEVER</strong> perform unauthorized database queries
                </li>
              </ul>
            </section>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold text-red-800 mb-2">
                ⚠️ VIOLATION OF THESE RULES MAY RESULT IN IMMEDIATE TERMINATION
              </h3>
              <p className="text-red-600">
                All admin activities are logged and monitored. Compliance is mandatory.
              </p>
            </div>

            <div className="text-center pt-8 border-t border-gray-200">
              <p className="text-gray-500 text-sm">
                Last Updated: {new Date().toLocaleDateString()} | 
                Admin Rules v2.1 | 
                Confidential & Proprietary
              </p>
            </div>
          </div>
        </div>
      </div>
      <FooterWithNewsletter/>
    </div>
  );
}
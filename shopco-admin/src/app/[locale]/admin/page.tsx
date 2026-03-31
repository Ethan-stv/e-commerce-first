"use client";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/header/navbar";
import FooterWithNewsletter from "@/components/footer";
import { Shield, Settings, Package, Users, FileText, Tag } from "lucide-react";

export default function AdminPanel() {
  const router = useRouter();

  const adminActions = [
    {
      icon: Package,
      title: "Product Management",
      description: "Add, edit and delete products",
      href: "/products",
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
    },
    {
      icon: Users,
      title: "Users",
      description: "Manage users and their permissions",
      href: "/roles",
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
    },
    {
      icon: FileText,
      title: "Orders",
      description: "View and process orders",
      href: "/orders",
      color: "bg-green-50 hover:bg-green-100 border-green-200",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-satoshi">
      <Navbar />

      <main className="flex-1 from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-full mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Welcome to Admin Panel
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Manage your store with ease. Select a section below to get
              started.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {adminActions.map((action) => (
              <button
                key={action.href}
                onClick={() => router.push(action.href)}
                className={`${action.color} border-2 rounded-xl p-6 text-left transition-all duration-200 transform hover:scale-105 hover:shadow-lg`}
              >
                <div className="flex items-start space-x-4">
                  <div>
                    <action.icon className="w-8 h-8 text-gray-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {action.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {action.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-200 p-8 shadow-sm mt-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Quick Tips
            </h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <p className="text-gray-700">
                  Regularly update product information for better user
                  experience
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <p className="text-gray-700">
                  Process orders promptly to increase customer loyalty
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <p className="text-gray-700">
                  Use categories and tags for easy store navigation
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterWithNewsletter />
    </div>
  );
}

import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { useAuth } from "../providers/auth-provider";

export function Footer() {
  const { user, logout } = useAuth();
  return (
    <footer className="border-t bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-evenly gap-20">
          <div className="space-y-4">
            <Link
              href={user ? "/dashboard" : "/"}
              className="flex items-center gap-2 font-bold text-xl"
            >
              <MessageSquare className="h-6 w-6 text-green-600" />
              <div>
                <span className="text-green-600">Crowd</span>
                <span className="text-black dark:text-white">Query</span>
              </div>
            </Link>
            <p className="text-gray-600 dark:text-gray-400">
              Ask, share, and connect with communities around the world.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <div className="space-y-2 text-sm">
              <Link
                href="mailto:shashanky1502@gmail.com"
                className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <div className="space-y-2 text-sm">
              <Link
                href="/privacy"
                className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Crowdquery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

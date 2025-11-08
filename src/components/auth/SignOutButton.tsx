"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

export default function SignOutButton() {
	const router = useRouter();
	const supabase = createClient();

	const handleSignOut = async () => {
		await supabase.auth.signOut();
		toast.success("Signed out successfully");
		router.push("/sign-in");
		router.refresh();
	};

	return (
		<button
			onClick={handleSignOut}
			className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
		>
			<LogOut className="h-4 w-4" />
			Sign Out
		</button>
	);
}

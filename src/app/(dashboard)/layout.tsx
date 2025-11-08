import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/auth/SignOutButton";

export default async function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		redirect("/sign-in");
	}

	return (
		<div className="min-h-screen bg-gray-50">
			<header className="sticky top-0 z-50 border-b bg-white shadow-sm">
				<div className="container mx-auto flex h-16 items-center justify-between px-4">
					<div className="flex items-center gap-2">
						<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
							DV
						</div>
						<h1 className="text-xl font-bold">DataVista</h1>
					</div>

					<div className="flex items-center gap-4">
						<span className="text-sm text-gray-600">{user.email}</span>
						<SignOutButton />
					</div>
				</div>
			</header>

			<main className="container mx-auto p-4">{children}</main>
		</div>
	);
}

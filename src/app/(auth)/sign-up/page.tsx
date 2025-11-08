import SignUpForm from "@/components/auth/SignUpForm";

export default function SignUpPage() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
			<div className="w-full max-w-md space-y-8">
				<div className="text-center">
					<h2 className="text-3xl font-bold tracking-tight">
						Create an account
					</h2>
					<p className="mt-2 text-sm text-gray-600">
						Start analyzing your data with DataVista
					</p>
				</div>
				<SignUpForm />
			</div>
		</div>
	);
}

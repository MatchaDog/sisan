import { useAuth } from "../hooks/use-auth";

export function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-4">
        <h2 className="text-2xl font-semibold text-gray-800">Welcome, {user?.name}!</h2>
        <p className="mt-2 text-gray-600">This is a protected dashboard.</p>
        <p className="mt-2 text-sm text-gray-500">User ID: {user?.id}</p>
        <p className="mt-1 text-sm text-gray-500">Email: {user?.email}</p>
      </div>
    </div>
  );
}

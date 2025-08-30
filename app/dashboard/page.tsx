import { auth, currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const authObj = await auth();
  const authUser = await currentUser();

  console.log(authObj);
  console.log(authUser);

  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}

import { requireSession } from "@/features/auth/server-session";
import { OrdersList } from "@/features/orders/views";
import { OrderAnalytics } from "@/features/orders/analytics";



export const metadata = { title: "Order Overview" };
export const dynamic = "force-dynamic";

export default async function Page() {
  const user = await requireSession("/admin/orders", "super");
  
  
  return <section className="space-y-4 py-4">
    <h1 className="text-3xl font-bold">Order Overview</h1>
    <OrderAnalytics />
    <OrdersList owner={user.id} admin/>
  </section>;
}

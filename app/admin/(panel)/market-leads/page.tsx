import { redirect } from "next/navigation";

export default function MarketLeadsRedirect() {
  redirect("/admin/leads");
}

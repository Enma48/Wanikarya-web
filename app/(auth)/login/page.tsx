import { fetchStores } from "@/lib/catalog-db";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const womanpreneurs = await fetchStores();
  return <LoginForm womanpreneurs={womanpreneurs} />;
}

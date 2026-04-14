import { notFound } from "next/navigation";
import { getClientById } from "@/lib/data/clients";
import { ClientDetailView } from "./_components/client-detail-view";

interface ClientDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ClientDetailPage({ params }: ClientDetailPageProps) {
  const { id } = await params;
  const client = getClientById(id);

  if (!client) {
    notFound();
  }

  return <ClientDetailView client={client} />;
}

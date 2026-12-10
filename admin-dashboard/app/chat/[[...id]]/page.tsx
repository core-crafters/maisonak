import ChatLayout from "@/components/chat/Chatlayout";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";

interface ChatPageProps {
  params: Promise<{
    id?: string[];
  }>;
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { id } = await params;

  const targetUserId = id?.[0];

  return (
    <DashboardLayout title="Messages">
      <div className="h-[calc(95vh-4rem)]">
        <ChatLayout targetUserId={targetUserId} />
      </div>
    </DashboardLayout>
  );
}

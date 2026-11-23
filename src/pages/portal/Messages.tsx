import { useData } from '../../context/DataContext';
import { CURRENT_CLIENT_ID } from '../../data/mock';
import { PageHead } from '../../components/ui';
import { MessageCenter } from '../../components/MessageCenter';

export default function PortalMessages() {
  const { clients } = useData();
  const me = clients.find((c) => c.id === CURRENT_CLIENT_ID)!;
  return (
    <>
      <PageHead title="Messages" subtitle="Talk to your accounting team. We usually reply within a few hours." />
      <MessageCenter clientId={me.id} as="client" author={me.name} />
    </>
  );
}

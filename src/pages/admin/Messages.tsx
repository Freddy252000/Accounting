import { team } from '../../data/mock';
import { PageHead } from '../../components/ui';
import { MessageCenter } from '../../components/MessageCenter';

export default function AdminMessages() {
  return (
    <>
      <PageHead title="Messages" subtitle="Client conversations across the practice." />
      <MessageCenter as="staff" author={team[0].name} />
    </>
  );
}

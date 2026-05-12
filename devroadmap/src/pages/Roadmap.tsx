import { useParams } from 'react-router-dom';

export default function Roadmap() {
  const { roadmapId } = useParams();
  return <div>Roadmap: {roadmapId}</div>;
}

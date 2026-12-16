export interface LoaderProps {
  label?: string;
}

export function Loader({ label = 'Chargement…' }: LoaderProps) {
  return <p className="loader">{label}</p>;
}

type NewsCardProps = {
  headline: string;
};

export default function NewsCard({ headline }: NewsCardProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-blue-500">
      <p>{headline}</p>
    </div>
  );
}
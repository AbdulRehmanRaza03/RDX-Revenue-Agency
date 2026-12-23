/** Shown on the admin screens when the live site has no database connected yet. */
export function DbMissing() {
  return (
    <div className="rounded-xl bg-amber-50 p-4 text-[15px] leading-relaxed text-amber-900">
      <p className="font-semibold">The admin database is not connected yet.</p>
      <p className="mt-1">
        In Vercel, open the project → Storage → connect a Turso database, then redeploy. The website and its forms work normally in the meantime.
      </p>
    </div>
  );
}

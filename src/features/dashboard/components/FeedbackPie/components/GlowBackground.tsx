export default function GlowBackground() {
  return (
    <>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-purple-500/10 blur-3xl rounded-full" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full" />
    </>
  );
}

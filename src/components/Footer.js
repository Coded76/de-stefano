export default function Footer() {
  return (
    <footer className="border-t border-white/6 py-8">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-4">
        <span className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} DevStevo. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

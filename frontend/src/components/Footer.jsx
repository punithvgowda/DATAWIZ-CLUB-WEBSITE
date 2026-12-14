function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-8 text-center">
        <h2 className="text-xl font-bold">
          DATA<span className="text-brand-light">WIZ</span>
        </h2>

        <a
          href="https://www.instagram.com/datawiz_nmit/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-brand-light"
        >
          Instagram
        </a>

        <p className="mt-5 text-sm text-muted">
          © {new Date().getFullYear()} DATAWIZ. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
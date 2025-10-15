import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 mt-12 border-t border-white/6">
      <div className="container mx-auto text-center text-sm text-gray-400">
        <p>
          Built with ❤️ for the Re community • © Timilehin{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

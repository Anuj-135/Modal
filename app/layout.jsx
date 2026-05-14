import "./globals.css";

export default function RootLayout({ children, modal }) {
  return (
    <html>
      <body>
        {modal}
        {children}
      </body>
    </html>
  );
}

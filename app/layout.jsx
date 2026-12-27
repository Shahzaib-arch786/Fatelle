import "./globals.css";

export const metadata = {
  title: "Fatelle — Find the story that feels like yours",
  description: "Discover Urdu and English novels by mood, genre and trope.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu&family=Nunito:wght@400;600;700&family=Playfair+Display:wght@500;700&display=swap" /></head>
      <body className="font-sans">{children}</body>
    </html>
  );
}

export const metadata = {
  title: 'A11y Test',
  description: 'Test repo for accessibility scanning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

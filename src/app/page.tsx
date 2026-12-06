export default function HomePage() {
  return (
    <main style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Welcome to A11y Test</h1>
      
      <p>This page has 3 accessibility issues for testing:</p>

      {/* Issue 1: Image sans alt text */}
      <section style={{ marginTop: '20px' }}>
        <h2>Issue 1: Missing alt text</h2>
        <img src="/logo.png" alt="Logo de l'entreprise" width={100} height={100} />
      </section>

      {/* Issue 2: Input sans label associé */}
      <section style={{ marginTop: '20px' }}>
        <h2>Issue 2: Input without label</h2>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Enter your email" />
      </section>

      {/* Issue 3: Bouton sans texte accessible */}
      <section style={{ marginTop: '20px' }}>
        <h2>Issue 3: Button without accessible name</h2>
        <button style={{ padding: '10px', fontSize: '20px' }}>
          <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  )
}

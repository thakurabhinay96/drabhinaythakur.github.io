import Head from 'next/head'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Head>
        {/* SEO Meta Tags */}
        <title>Dr. Abhinay Thakur – Corrosion Scientist & Materials Chemist</title>
        <meta name="description" content="Official website of Dr. Abhinay Thakur, corrosion scientist and materials chemist specializing in nanomaterials-based coatings, green chemistry, and sustainable corrosion mitigation." />
        <meta name="keywords" content="Dr. Abhinay Thakur, corrosion scientist, nanomaterials, green chemistry, corrosion inhibitors, materials chemist, self-healing coatings, sustainable chemistry, Coordination Chemistry Reviews" />
        <meta name="author" content="Dr. Abhinay Thakur" />
        <meta property="og:title" content="Dr. Abhinay Thakur – Corrosion Scientist & Materials Chemist" />
        <meta property="og:description" content="Explore the research, publications, and books of Dr. Abhinay Thakur in corrosion science, nanotechnology, and green chemistry." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.drabhinaythakur.com" />
        <meta property="og:image" content="/profile.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Dr. Abhinay Thakur – Corrosion Scientist & Materials Chemist" />
        <meta name="twitter:description" content="Official website of Dr. Abhinay Thakur, researcher in corrosion science, nanomaterials, and eco-friendly coatings." />
        <meta name="twitter:image" content="/profile.jpg" />
        <link rel="canonical" href="https://www.drabhinaythakur.com" />
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Dr. Abhinay Thakur",
            "url": "https://www.drabhinaythakur.com",
            "image": "https://www.drabhinaythakur.com/profile.jpg",
            "jobTitle": "Professor of Chemistry",
            "affiliation": {
              "@type": "CollegeOrUniversity",
              "name": "Nalanda College of Engineering"
            },
            "worksFor": {
              "@type": "CollegeOrUniversity",
              "name": "Bihar Engineering University"
            },
            "sameAs": [
              "https://scholar.google.com",
              "https://www.researchgate.net",
              "https://www.linkedin.com"
            ]
          }
          `}
        </script>
      </Head>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-bold text-blue-700">Dr. Abhinay Thakur</h1>
          <nav className="space-x-6">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#research" className="hover:text-blue-600">Research</a>
            <a href="#publications" className="hover:text-blue-600">Publications</a>
            <a href="#books" className="hover:text-blue-600">Books</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-100 to-blue-200 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Corrosion Scientist & Materials Chemist</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700">
          Advancing sustainable solutions in corrosion science, nanomaterials, and green chemistry
          through innovative research, publications, and industry collaborations.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-semibold mb-6 text-blue-700">About Me</h3>
        <p className="text-lg leading-relaxed text-gray-700">
          I am Dr. Abhinay Thakur, a researcher and academic specializing in corrosion mitigation,
          nanomaterials-based coatings, and green chemistry approaches for sustainable engineering.
          With a strong background in physical chemistry, my work spans both fundamental studies and
          industrial applications, with emphasis on nanotechnology, eco-friendly inhibitors, and
          advanced thin-film coatings. I have authored and co-edited several books, and published in
          high-impact journals such as <em>Coordination Chemistry Reviews</em>.
        </p>
      </section>

      {/* Research Interests */}
      <section id="research" className="bg-gray-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-semibold mb-6 text-blue-700">Research Interests</h3>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
            <li>Corrosion inhibition using nanomaterials and eco-friendly strategies</li>
            <li>Carbon allotropes and nanotubes in protective coatings</li>
            <li>Self-healing and superhydrophobic thin films</li>
            <li>Green chemistry approaches for industrial sustainability</li>
            <li>Biocompatible coatings for biomedical implants</li>
          </ul>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="max-w-5xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-semibold mb-6 text-blue-700">Selected Publications</h3>
        <ul className="space-y-4 text-gray-700 text-lg">
          <li>
            Thakur, A. et al. (2023). "Reducing Corrosive Effects on Surfaces." <em>Coordination Chemistry Reviews</em>.
          </li>
          <li>
            Thakur, A. et al. (2022). "Recent Innovations in Nano Container-Based Self-Healing Coatings." <em>Current Nanoscience</em>.
          </li>
          <li>
            Thakur, A. et al. (2022). "Carbon Allotropes as Corrosion Inhibitors." <em>ACS Symposium Series</em>.
          </li>
          <li>
            Thakur, A. et al. (2024). "Surface Treatments for Biocompatibility and Corrosion Resistance in Titanium Implants." <em>Applied Chemical Engineering</em>.
          </li>
        </ul>
      </section>

      {/* Books Section */}
      <section id="books" className="bg-gray-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-semibold mb-6 text-blue-700">Books</h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li><em>Innovations in Nanomaterials-Based Corrosion Inhibitors</em> (2024)</li>
            <li><em>Corrosion Mitigation: Biomass and Other Natural Products</em> (2022)</li>
            <li><em>Encapsulated Corrosion Inhibitors for Eco-Benign Smart Coatings</em> (2024)</li>
            <li><em>Corrosion Mitigation Coatings: Functionalized Thin Film Fundamentals</em> (2024)</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-5xl mx-auto py-16 px-4 text-center">
        <h3 className="text-3xl font-semibold mb-6 text-blue-700">Contact</h3>
        <p className="text-lg text-gray-700 mb-4">
          For research collaborations, speaking invitations, or academic inquiries:
        </p>
        <p className="text-lg font-medium">📧 abhinaythakur[at]gmail.com</p>
        <div className="mt-6 space-x-6">
          <a href="https://scholar.google.com" className="text-blue-600 hover:underline">Google Scholar</a>
          <a href="https://www.researchgate.net" className="text-blue-600 hover:underline">ResearchGate</a>
          <a href="https://www.linkedin.com" className="text-blue-600 hover:underline">LinkedIn</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-6 text-center text-gray-600">
        © {new Date().getFullYear()} Dr. Abhinay Thakur. All Rights Reserved.
      </footer>
    </div>
  )
}

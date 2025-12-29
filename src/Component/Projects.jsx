export default function Projects() {
  return (
    <section id="projects" className="container py-5">
      <h2 className="mb-4">Projets</h2>

      <div className="card mb-3">
        <div className="card-body">
          <h5>Gestion de location de caftans (React)</h5>
          <p>Application pour gérer caftans, clientes et locations avec calcul des coûts.</p>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <h5>Gestion de librairie (Laravel)</h5>
          <p>Application CRUD pour gérer livres, clients et emprunts.</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5>Portfolio personnel</h5>
          <p>Site responsive présentant mes compétences et projets.</p>
        </div>
      </div>
    </section>
  );
}

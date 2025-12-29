export default function Skills() {
  return (
    <section id="skills" className="bg-light py-5">
      <div className="container">
        <h2 className="mb-4">Compétences</h2>
        <div className="row">
          <div className="col-md-4">
            <h5>Front-end</h5>
            <ul>
              <li>HTML5 / CSS3</li>
              <li>Bootstrap</li>
              <li>JavaScript</li>
              <li>React.js</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Back-end</h5>
            <ul>
              <li>PHP</li>
              <li>Laravel (MVC)</li>
              <li>MySQL</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Outils</h5>
            <ul>
              <li>Git / GitHub / GitLab</li>
              <li>VS Code</li>
              <li>Figma</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

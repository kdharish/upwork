import React, { useState } from 'react';

// Products page - listing deployed projects with previews
const Products = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Project Alpha',
      description: 'A brief description of Project Alpha.',
      link: 'https://nikhil-gahlaut-portfolio.netlify.app/'
    },
    {
      id: 2,
      name: 'Project Beta',
      description: 'A brief description of Project Beta.',
      link: 'https://dev-market.vercel.app/'
    },
    {
      id: 3,
      name: 'Project Gamma',
      description: 'A brief description of Project Gamma.',
      link: 'https://app.netlify.com/projects/techspecialists/'
    },
    {
      id: 4,
      name: 'Project Delta',
      description: 'A brief description of Project Delta.',
      link: 'https://kdharry.netlify.app/'
    }
  ]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    link: ''
  });

  const openPreview = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const openForm = () => {
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setFormData({ name: '', description: '', link: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.description && formData.link) {
      const newProject = {
        id: projects.length + 1,
        ...formData
      };
      setProjects(prev => [...prev, newProject]);
      closeForm();
    }
  };

  return (
    <>
      <div className="products-section">
        <button className="add-project-button" onClick={openForm}>Add Project</button>
      </div>
      <div className="page products-page">
        <h2>Our Deployed Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-preview" onClick={() => openPreview(project)}>
                <iframe
                  src={project.link}
                  title={`${project.name} Preview`}
                  className="preview-iframe"
                  sandbox="allow-scripts allow-same-origin"
                ></iframe>
                <div className="preview-overlay">
                  <span>Click to View Live Preview</span>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="view-link">
                  Visit Live Site
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedProject.name}</h3>
              <button className="close-modal" onClick={closeModal}>×</button>
            </div>
            <div className="modal-body">
              <iframe
                src={selectedProject.link}
                title={`${selectedProject.name} Live Preview`}
                className="live-preview-iframe"
                sandbox="allow-scripts allow-same-origin"
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="slide-form-overlay" onClick={closeForm}>
          <div className="slide-form-content" onClick={(e) => e.stopPropagation()}>
            <div className="slide-form-header">
              <h3>Add New Project</h3>
              <button className="close-form" onClick={closeForm}>×</button>
            </div>
            <form className="add-project-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Project Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter project name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter project description"
                  rows="4"
                ></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="link">Project Link</label>
                <input
                  type="url"
                  id="link"
                  name="link"
                  value={formData.link}
                  onChange={handleInputChange}
                  required
                  placeholder="https://example.com"
                />
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={closeForm}>Cancel</button>
                <button type="submit" className="submit-btn">Add Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Products;


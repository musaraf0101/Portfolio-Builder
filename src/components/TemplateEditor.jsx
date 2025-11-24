import { useState, useEffect } from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const TemplateEditor = ({ template, onBack }) => {
  const [fields, setFields] = useState(template.fields);
  const [projects, setProjects] = useState(template.projects || []);
  const [skills, setSkills] = useState(template.skills || []);
  const [softSkills, setSoftSkills] = useState(template.softSkills || []);
  const [templateFiles, setTemplateFiles] = useState({ html: '', css: '', js: '' });
  const [loading, setLoading] = useState(true);
  const [previewWidth, setPreviewWidth] = useState('100%');
  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    loadTemplate();
    
    const saved = localStorage.getItem(`template_${template.id}`);
    if (saved) {
      const savedData = JSON.parse(saved);
      setFields(savedData.fields || template.fields);
      setProjects(savedData.projects || template.projects || []);
      setSkills(savedData.skills || template.skills || []);
      setSoftSkills(savedData.softSkills || template.softSkills || []);
    }
  }, [template.id]);

  useEffect(() => {
    const dataToSave = { fields, projects, skills, softSkills };
    localStorage.setItem(`template_${template.id}`, JSON.stringify(dataToSave));
    if (templateFiles.html) {
      updatePreview();
    }
  }, [fields, projects, skills, softSkills, templateFiles]);

  const loadTemplate = async () => {
    try {
      const [htmlRes, cssRes, jsRes] = await Promise.all([
        fetch(`/templates/${template.id}/index.html`),
        fetch(`/templates/${template.id}/style.css`),
        fetch(`/templates/${template.id}/script.js`)
      ]);
      
      const html = await htmlRes.text();
      const css = await cssRes.text();
      const js = await jsRes.text();
      
      setTemplateFiles({ html, css, js });
      setLoading(false);
    } catch (error) {
      console.error('Error loading template:', error);
      setLoading(false);
    }
  };

  const generateProjectsHTML = () => {
    // For template1, use Bootstrap card structure
    if (template.id === 'template1') {
      return projects.map(project => `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="project-card">
            <div class="project-image-container">
              <img src="${project.image}" alt="${project.title}" class="project-image"/>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">
              ${project.technologies.split(',').map(tech => `<span class="tag btn btn-danger">${tech.trim()}</span>`).join('')}
            </div>
            <a href="${project.link}" target="_blank"><i class="bi bi-github"></i></a>
          </div>
        </div>
      `).join('');
    }
    
    // For other templates
    return projects.map(project => `
      <div class="col-md-6 col-lg-4">
        <div class="project-card">
          <img src="${project.image}" alt="${project.title}" class="project-image">
          <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <p class="project-tech"><strong>Tech:</strong> ${project.technologies}</p>
            <a href="${project.link}" class="project-link" target="_blank">View Project</a>
          </div>
        </div>
      </div>
    `).join('');
  };

  const generateSkillsHTML = () => {
    // For template4, generate skill tags
    if (template.id === 'template4') {
      return skills.map(skill => `<span class="skill">${skill.name}</span>`).join('');
    }
    
    // For template1, generate Bootstrap progress bars
    if (template.id === 'template1') {
      return skills.map(skill => `
        <div class="mb-3">
          <h6 class="mb-1">${skill.name}</h6>
          <div class="progress">
            <div class="progress-bar progress-bar-custom" role="progressbar" style="width: ${skill.level}%" 
                 aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
              ${skill.level}%
            </div>
          </div>
        </div>
      `).join('');
    }
    
    // For other templates, generate progress bars
    return skills.map(skill => `
      <div class="col-md-6 skill-item">
        <div class="skill-name">${skill.name}</div>
        <div class="progress">
          <div class="progress-bar" role="progressbar" style="width: ${skill.level}%" 
               aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
            ${skill.level}%
          </div>
        </div>
      </div>
    `).join('');
  };

  const generateSoftSkillsHTML = () => {
    return softSkills.map(skill => `
      <div class="mb-3">
        <h6 class="mb-1">${skill.name}</h6>
        <div class="progress">
          <div class="progress-bar progress-bar-custom" role="progressbar" style="width: ${skill.level}%" 
               aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
            ${skill.level}%
          </div>
        </div>
      </div>
    `).join('');
  };

  const generateToolsHTML = () => {
    const tools = [
      { name: 'HTML', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/1200px-HTML5_logo_and_wordmark.svg.png' },
      { name: 'CSS', icon: 'https://coryrylan.com/assets/css-CfW5UZaa.svg' },
      { name: 'JavaScript', icon: 'https://logos-world.net/wp-content/uploads/2023/02/JavaScript-Symbol.png' },
      { name: 'Java', icon: 'https://images.icon-icons.com/2699/PNG/512/java_logo_icon_169577.png' },
      { name: 'PHP', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/PHP-logo.svg/1200px-PHP-logo.svg.png' },
      { name: 'Laravel', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Laravel.svg/800px-Laravel.svg.png' },
      { name: 'Python', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/800px-Python-logo-notext.svg.png' },
      { name: 'Flutter', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Google-flutter-logo.svg/1024px-Google-flutter-logo.svg.png' },
      { name: 'Bootstrap', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Bootstrap_logo.svg/1200px-Bootstrap_logo.svg.png' },
      { name: 'VS Code', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Visual_Studio_Code_1.35_icon.svg/1200px-Visual_Studio_Code_1.35_icon.svg.png' },
      { name: 'Git', icon: 'https://avatars.githubusercontent.com/u/18133?s=280&v=4' },
      { name: 'GitHub', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/GitHub_Invertocat_Logo.svg/1200px-GitHub_Invertocat_Logo.svg.png' },
      { name: 'MySQL', icon: 'https://sc.filehippo.net/images/t_app-icon-l/p/917c77e8-96d1-11e6-8453-00163ed833e7/4171024085/mysql-com-logo' },
      { name: 'Android Studio', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Android_Studio_Logo_2024.svg/640px-Android_Studio_Logo_2024.svg.png' },
      { name: 'Figma', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
      { name: 'Post Man', icon: 'https://images.icon-icons.com/3053/PNG/512/postman_macos_bigsur_icon_189815.png' }
    ];
    
    // For template1, use Bootstrap grid
    if (template.id === 'template1') {
      return tools.map(tool => `
        <div class="col-6 col-sm-4 col-md-3 col-lg-2">
          <div class="tech-card">
            <img src="${tool.icon}" alt="${tool.name}" class="tech-icon"/>
            <span class="tech-name">${tool.name}</span>
          </div>
        </div>
      `).join('');
    }
    
    // For template4
    return tools.map(tool => `
      <div class="tool-item">
        <img src="${tool.icon}" alt="${tool.name}" width="80" height="80">
        <p>${tool.name}</p>
      </div>
    `).join('');
  };

  const updatePreview = () => {
    let html = templateFiles.html;
    let css = templateFiles.css;
    
    // Replace basic field placeholders
    Object.keys(fields).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, fields[key]);
    });
    
    // Replace projects placeholder
    html = html.replace('{{projects}}', generateProjectsHTML());
    
    // Replace skills placeholder
    html = html.replace('{{skillsHTML}}', generateSkillsHTML());
    
    // Replace soft skills placeholder
    html = html.replace('{{softSkillsHTML}}', generateSoftSkillsHTML());
    
    // Replace tools placeholder
    html = html.replace('{{toolsHTML}}', generateToolsHTML());
    
    // Add color styles
    const colorStyles = `
      <style>
        .navbar { background-color: ${fields.primaryColor} !important; }
        .hero-section { background: linear-gradient(135deg, ${fields.primaryColor} 0%, #667eea 100%); }
        .hero { background: linear-gradient(135deg, ${fields.primaryColor} 0%, ${fields.secondaryColor || fields.primaryColor} 100%); }
        .sidebar { background: ${fields.primaryColor}; }
        .section-title, .card-title, .project-title, .skills h2, .contact h2, .projects h2, .main-content h2, .logo { color: ${fields.primaryColor}; }
        .section-title::after { background-color: ${fields.primaryColor}; }
        .progress-bar { background-color: ${fields.primaryColor}; }
        .project-link, .btn { background-color: ${fields.primaryColor}; }
        .project-link:hover, .btn:hover { background-color: ${fields.primaryColor}; }
        .contact-info i, .contact-icon { color: ${fields.primaryColor}; }
        .project-tech { color: ${fields.secondaryColor || fields.primaryColor}; }
        .skill:hover { background-color: ${fields.primaryColor}; }
        .service-icon { color: ${fields.primaryColor}; }
        .social-link:hover { background-color: ${fields.primaryColor}; }
        .institution { color: ${fields.primaryColor}; }
        .profile-photo-container::before { border-top-color: ${fields.primaryColor}; border-right-color: ${fields.primaryColor}; }
        .profile-photo-container::after { border-bottom-color: ${fields.secondaryColor || fields.primaryColor}; border-left-color: ${fields.secondaryColor || fields.primaryColor}; }
        nav ul li a::after { background-color: ${fields.primaryColor}; }
        footer { background-color: ${fields.secondaryColor || fields.primaryColor}; }
        body { font-family: ${fields.fontFamily}; color: ${fields.textColor}; background-color: ${fields.backgroundColor}; }
      </style>
    `;
    
    // Inject CSS and color styles
    const styleTag = `<style>${css}</style>${colorStyles}`;
    html = html.replace('</head>', `${styleTag}</head>`);
    
    // Inject JS
    const scriptTag = `<script>${templateFiles.js}</script>`;
    html = html.replace('</body>', `${scriptTag}</body>`);
    
    const iframe = document.getElementById('preview-iframe');
    if (iframe) {
      iframe.srcdoc = html;
    }
  };

  const handleFieldChange = (key, value) => {
    setFields(prev => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (key, file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      handleFieldChange(key, e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleProjectChange = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    setProjects(newProjects);
  };

  const handleProjectImageUpload = (index, file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      handleProjectChange(index, 'image', e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const addProject = () => {
    setProjects([...projects, {
      id: Date.now(),
      title: 'New Project',
      description: 'Project description',
      image: 'https://via.placeholder.com/400x300',
      link: 'https://example.com',
      technologies: 'HTML, CSS, JavaScript'
    }]);
  };

  const removeProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  const handleSkillChange = (index, field, value) => {
    const newSkills = [...skills];
    newSkills[index] = { ...newSkills[index], [field]: value };
    setSkills(newSkills);
  };

  const addSkill = () => {
    setSkills([...skills, {
      id: Date.now(),
      name: 'New Skill',
      level: 50
    }]);
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const downloadZip = async () => {
    const zip = new JSZip();
    
    let html = templateFiles.html;
    let css = templateFiles.css;
    const js = templateFiles.js;
    
    // Replace all placeholders
    Object.keys(fields).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, fields[key]);
    });
    
    html = html.replace('{{projects}}', generateProjectsHTML());
    html = html.replace('{{skillsHTML}}', generateSkillsHTML());
    
    // Add color styles to CSS
    const colorStyles = `
/* Custom Colors */
.navbar { background-color: ${fields.primaryColor} !important; }
.hero-section { background: linear-gradient(135deg, ${fields.primaryColor} 0%, #667eea 100%); }
.hero { background: linear-gradient(135deg, ${fields.primaryColor} 0%, ${fields.secondaryColor || fields.primaryColor} 100%); }
.sidebar { background: ${fields.primaryColor}; }
.section-title, .card-title, .project-title, .skills h2, .contact h2, .projects h2, .main-content h2, .logo { color: ${fields.primaryColor}; }
.section-title::after { background-color: ${fields.primaryColor}; }
.progress-bar { background-color: ${fields.primaryColor}; }
.project-link { background-color: ${fields.primaryColor}; }
.project-link:hover { background-color: ${fields.primaryColor}; }
.contact-info i { color: ${fields.primaryColor}; }
.project-tech { color: ${fields.secondaryColor || fields.primaryColor}; }
body { font-family: ${fields.fontFamily}; color: ${fields.textColor}; background-color: ${fields.backgroundColor}; }
`;
    
    css = css + '\n' + colorStyles;
    
    zip.file('index.html', html);
    zip.file('style.css', css);
    zip.file('script.js', js);
    
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `${fields.name.replace(/\s+/g, '_')}_portfolio.zip`);
  };

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{
        width: '400px',
        padding: '20px',
        overflowY: 'auto',
        borderRight: '1px solid #e0e0e0',
        background: '#f9f9f9'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <button
            onClick={onBack}
            style={{
              padding: '10px 20px',
              background: '#666',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            ← Back to Gallery
          </button>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px' 
        }}>
          <h2 style={{ margin: 0 }}>Edit Content</h2>
          <button
            onClick={() => {
              if (confirm('Reset all changes to default values?')) {
                setFields(template.fields);
                setProjects(template.projects || []);
                setSkills(template.skills || []);
                localStorage.removeItem(`template_${template.id}`);
              }
            }}
            style={{
              padding: '6px 12px',
              background: '#ff6b6b',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Reset
          </button>
        </div>
        
        <div style={{
          padding: '12px',
          background: '#e3f2fd',
          borderRadius: '6px',
          marginBottom: '20px',
          fontSize: '14px',
          color: '#1976d2'
        }}>
          💡 Changes are auto-saved. Edit and see live preview!
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '5px', marginBottom: '20px', borderBottom: '2px solid #ddd' }}>
          <button
            onClick={() => setActiveTab('basic')}
            style={{
              flex: 1,
              padding: '10px',
              background: activeTab === 'basic' ? '#667eea' : 'transparent',
              color: activeTab === 'basic' ? 'white' : '#666',
              border: 'none',
              borderBottom: activeTab === 'basic' ? '3px solid #667eea' : 'none',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Basic Info
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            style={{
              flex: 1,
              padding: '10px',
              background: activeTab === 'skills' ? '#667eea' : 'transparent',
              color: activeTab === 'skills' ? 'white' : '#666',
              border: 'none',
              borderBottom: activeTab === 'skills' ? '3px solid #667eea' : 'none',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Skills
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            style={{
              flex: 1,
              padding: '10px',
              background: activeTab === 'projects' ? '#667eea' : 'transparent',
              color: activeTab === 'projects' ? 'white' : '#666',
              border: 'none',
              borderBottom: activeTab === 'projects' ? '3px solid #667eea' : 'none',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Projects
          </button>
        </div>

        {/* Basic Info Tab */}
        {activeTab === 'basic' && (
          <div>
            {Object.keys(fields).map(key => {
              const isColor = key.includes('Color');
              const isImage = key.includes('Image');
              const isLongText = ['bio', 'experience', 'education', 'skills', 'aboutIntro'].includes(key);
              
              return (
                <div key={key} style={{ marginBottom: '20px' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '5px',
                    fontWeight: '500',
                    textTransform: 'capitalize'
                  }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </label>
                  
                  {isColor ? (
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <input
                        type="color"
                        value={fields[key]}
                        onChange={(e) => handleFieldChange(key, e.target.value)}
                        style={{ 
                          width: '60px', 
                          height: '40px', 
                          cursor: 'pointer',
                          border: '2px solid #ddd',
                          borderRadius: '6px'
                        }}
                      />
                      <input
                        type="text"
                        value={fields[key]}
                        onChange={(e) => handleFieldChange(key, e.target.value)}
                        style={{
                          flex: 1,
                          padding: '10px',
                          border: '1px solid #ddd',
                          borderRadius: '6px',
                          fontSize: '14px',
                          fontFamily: 'monospace'
                        }}
                      />
                    </div>
                  ) : isImage ? (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => e.target.files[0] && handleImageUpload(key, e.target.files[0])}
                        style={{ 
                          marginBottom: '10px',
                          padding: '8px',
                          border: '1px solid #ddd',
                          borderRadius: '6px',
                          width: '100%',
                          fontSize: '14px'
                        }}
                      />
                      {fields[key] && (
                        <div style={{ position: 'relative' }}>
                          <img
                            src={fields[key]}
                            alt="Preview"
                            style={{ 
                              width: '100%', 
                              maxHeight: '150px', 
                              objectFit: 'cover', 
                              borderRadius: '6px',
                              border: '2px solid #ddd'
                            }}
                          />
                          <button
                            onClick={() => handleFieldChange(key, 'https://via.placeholder.com/200')}
                            style={{
                              position: 'absolute',
                              top: '5px',
                              right: '5px',
                              padding: '4px 8px',
                              background: 'rgba(255,255,255,0.9)',
                              border: '1px solid #ddd',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  ) : isLongText ? (
                    <textarea
                      value={fields[key]}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      rows={4}
                      placeholder={`Enter your ${key}...`}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontFamily: 'inherit',
                        resize: 'vertical'
                      }}
                    />
                  ) : (
                    <input
                      type="text"
                      value={fields[key]}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      placeholder={`Enter ${key}...`}
                      style={{
                        width: '100%',
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div>
            <button
              onClick={addSkill}
              style={{
                width: '100%',
                padding: '10px',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginBottom: '20px',
                fontWeight: '600'
              }}
            >
              + Add Skill
            </button>
            
            {skills.map((skill, index) => (
              <div key={skill.id} style={{
                padding: '15px',
                background: 'white',
                borderRadius: '8px',
                marginBottom: '15px',
                border: '1px solid #ddd'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <strong>Skill #{index + 1}</strong>
                  <button
                    onClick={() => removeSkill(index)}
                    style={{
                      padding: '4px 8px',
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Remove
                  </button>
                </div>
                
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                  placeholder="Skill name"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}
                />
                
                <div>
                  <label style={{ fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                    Level: {skill.level}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={skill.level}
                    onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div>
            <button
              onClick={addProject}
              style={{
                width: '100%',
                padding: '10px',
                background: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginBottom: '20px',
                fontWeight: '600'
              }}
            >
              + Add Project
            </button>
            
            {projects.map((project, index) => (
              <div key={project.id} style={{
                padding: '15px',
                background: 'white',
                borderRadius: '8px',
                marginBottom: '15px',
                border: '1px solid #ddd'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <strong>Project #{index + 1}</strong>
                  <button
                    onClick={() => removeProject(index)}
                    style={{
                      padding: '4px 8px',
                      background: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Remove
                  </button>
                </div>
                
                <input
                  type="text"
                  value={project.title}
                  onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                  placeholder="Project title"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}
                />
                
                <textarea
                  value={project.description}
                  onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                  placeholder="Project description"
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px',
                    resize: 'vertical'
                  }}
                />
                
                <input
                  type="text"
                  value={project.technologies}
                  onChange={(e) => handleProjectChange(index, 'technologies', e.target.value)}
                  placeholder="Technologies (e.g., React, Node.js)"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}
                />
                
                <input
                  type="text"
                  value={project.link}
                  onChange={(e) => handleProjectChange(index, 'link', e.target.value)}
                  placeholder="Project link"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}
                />
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files[0] && handleProjectImageUpload(index, e.target.files[0])}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    marginBottom: '10px'
                  }}
                />
                
                {project.image && (
                  <img
                    src={project.image}
                    alt="Project preview"
                    style={{
                      width: '100%',
                      height: '100px',
                      objectFit: 'cover',
                      borderRadius: '4px',
                      border: '1px solid #ddd'
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}
        
        <button
          onClick={downloadZip}
          style={{
            width: '100%',
            padding: '15px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '1.1rem',
            cursor: 'pointer',
            fontWeight: '600',
            marginTop: '20px'
          }}
        >
          Download ZIP
        </button>
      </div>
      
      <div style={{ flex: 1, background: '#e5e5e5', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          padding: '15px 20px',
          background: '#fff',
          borderBottom: '1px solid #e0e0e0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', marginRight: '10px' }}>Preview:</span>
            <button
              onClick={() => setPreviewWidth('100%')}
              style={{
                padding: '8px 16px',
                background: previewWidth === '100%' ? '#667eea' : '#fff',
                color: previewWidth === '100%' ? '#fff' : '#333',
                border: '1px solid #ddd',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Desktop
            </button>
            <button
              onClick={() => setPreviewWidth('768px')}
              style={{
                padding: '8px 16px',
                background: previewWidth === '768px' ? '#667eea' : '#fff',
                color: previewWidth === '768px' ? '#fff' : '#333',
                border: '1px solid #ddd',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Tablet
            </button>
            <button
              onClick={() => setPreviewWidth('375px')}
              style={{
                padding: '8px 16px',
                background: previewWidth === '375px' ? '#667eea' : '#fff',
                color: previewWidth === '375px' ? '#fff' : '#333',
                border: '1px solid #ddd',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Mobile
            </button>
          </div>
          <button
            onClick={updatePreview}
            style={{
              padding: '8px 16px',
              background: '#fff',
              color: '#333',
              border: '1px solid #ddd',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            🔄 Refresh Preview
          </button>
        </div>
        
        <div style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '20px',
          overflowY: 'auto'
        }}>
          <div style={{
            width: previewWidth,
            height: '100%',
            background: '#fff',
            boxShadow: previewWidth !== '100%' ? '0 4px 20px rgba(0,0,0,0.1)' : 'none',
            transition: 'width 0.3s ease'
          }}>
            <iframe
              id="preview-iframe"
              style={{
                width: '100%',
                height: '100%',
                border: 'none'
              }}
              title="Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateEditor;

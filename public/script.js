/**
 * Frontend logic for the Personal Portfolio
 * Implements simple routing, API fetching, and form handling
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initial Route
    handleRoute();

    // Listen for navigation clicks
    window.addEventListener('popstate', handleRoute);
    
    document.body.addEventListener('click', e => {
        if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('/')) {
            e.preventDefault();
            const url = e.target.getAttribute('href');
            window.history.pushState({}, '', url);
            handleRoute();
        }
    });
});

/**
 * Basic Router
 */
async function handleRoute() {
    const path = window.location.pathname;
    const appContent = document.getElementById('app-content');
    
    if (path === '/' || path === '/index.html') {
        renderHomePage(appContent);
    } else if (path === '/contact') {
        renderContactPage(appContent);
    } else if (path.startsWith('/projects/')) {
        const id = path.split('/').pop();
        renderProjectDetailPage(appContent, id);
    } else {
        appContent.innerHTML = '<h1>404 - Page Not Found</h1>';
    }
}

/**
 * Page Renders
 */

async function renderHomePage(container) {
    const template = document.getElementById('home-template');
    container.innerHTML = '';
    container.appendChild(template.content.cloneNode(true));

    const projectList = document.getElementById('project-list-container');
    const searchInput = document.getElementById('search-projects');

    try {
        const response = await fetch('/projects');
        const projects = await response.json();
        
        displayProjects(projects, projectList);

        // Search filtering
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = projects.filter(p => 
                p.title.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
            displayProjects(filtered, projectList);
        });

    } catch (error) {
        console.error("Failed to fetch projects", error);
        projectList.innerHTML = '<p>Error loading projects. Please try again later.</p>';
    }
}

function displayProjects(projects, container) {
    container.innerHTML = '';
    if (projects.length === 0) {
        container.innerHTML = '<p>No projects found matching your search.</p>';
        return;
    }

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-testid', 'project-item');
        
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <div class="project-info">
                <h3 data-testid="project-title">${project.title}</h3>
                <p>${project.description}</p>
                <a href="/projects/${project.id}" class="btn-primary" style="display:inline-block; text-align:center; text-decoration:none;">View Details</a>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderContactPage(container) {
    const template = document.getElementById('contact-template');
    container.innerHTML = '';
    container.appendChild(template.content.cloneNode(true));

    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            const response = await fetch('/contacts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                form.reset();
                form.classList.add('submitted'); // Critical for UI tests
                status.textContent = 'Message sent successfully!';
                status.className = 'form-status success';
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            status.textContent = 'Error sending message. Please try again.';
            status.className = 'form-status error';
        }
    });
}

async function renderProjectDetailPage(container, id) {
    const template = document.getElementById('project-detail-template');
    container.innerHTML = '';
    container.appendChild(template.content.cloneNode(true));

    const detailContent = document.getElementById('project-detail-content');

    try {
        const response = await fetch(`/projects/${id}`);
        if (!response.ok) throw new Error("Not found");
        const project = await response.json();

        detailContent.innerHTML = `
            <h1 data-testid="page-heading">${project.title}</h1>
            <img src="${project.image}" alt="${project.title}" style="width:100%; max-height:500px; object-fit:cover; border-radius:12px; margin: 2rem 0;">
            <div class="content">
                <h2>Description</h2>
                <p>${project.description}</p>
            </div>
        `;
    } catch (error) {
        detailContent.innerHTML = '<h2>Project not found</h2>';
    }
}